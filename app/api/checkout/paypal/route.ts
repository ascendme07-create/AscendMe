import { NextResponse } from "next/server";
import { isPaypalConfigured } from "@/lib/payments/config";
import { getPayable } from "@/lib/payments/config";
import { createOrder, markOrderPaid } from "@/lib/orders";
import { getRequestUser } from "@/lib/auth/user";
import { rateLimit } from "@/lib/security/rate-limit";
import { withRetry } from "@/lib/security/retry";
import { paypalBodySchema } from "@/lib/security/schemas";

const SANDBOX_API = "https://api-m.sandbox.paypal.com";
const LIVE_API = "https://api-m.paypal.com";

function baseUrl() {
  return process.env.NEXT_PUBLIC_PAYPAL_ENV === "live" ? LIVE_API : SANDBOX_API;
}

async function paypalAccessToken() {
  // The REST token uses clientId:clientSecret basic auth.
  const user = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;
  const pass = process.env.PAYPAL_CLIENT_SECRET;
  if (!user || !pass) throw new Error("PayPal client id/secret missing");

  const res = await withRetry(() =>
    fetch(`${baseUrl()}/v1/oauth2/token`, {
      method: "POST",
      headers: {
        Authorization: "Basic " + Buffer.from(`${user}:${pass}`).toString("base64"),
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: "grant_type=client_credentials",
    }),
  );
  const data = await res.json();
  if (!res.ok) throw new Error(`PayPal auth failed: ${data?.error_description ?? res.status}`);
  return data.access_token as string;
}

export async function POST(request: Request) {
  // Pre-launch: raised to 100/min/IP so founding buyers never trip it, while an
  // abuse script still gets a 429 backstop. Lower again if abuse appears.
  const limited = rateLimit(request, { windowMs: 60_000, max: 100 });
  if (limited) {
    return NextResponse.json({ error: "Too many requests. Please slow down." }, { status: 429 });
  }

  if (!isPaypalConfigured()) {
    return NextResponse.json({ error: "PayPal is not configured." }, { status: 503 });
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = paypalBodySchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid request." }, { status: 400 });
  }
  const body = parsed.data;
  const payable = body.productId ? getPayable(body.productId) : null;

  // ── create ──────────────────────────────────────────────────────
  if (body.action === "create") {
    if (!payable) return NextResponse.json({ error: "Unknown product." }, { status: 400 });

    const user = await getRequestUser();
    let orderId: string | undefined;
    try {
      const order = await createOrder({
        userId: user?.id ?? null,
        email: user?.email ?? null,
        productId: payable.product.id,
        productTitle: payable.product.title,
        amountCents: payable.amountCents,
        currency: payable.currency,
        provider: "paypal",
      });
      orderId = order.id;
    } catch {
      // storage optional
    }

    let token: string;
    try {
      token = await paypalAccessToken();
    } catch (e) {
      return NextResponse.json({ error: (e as Error).message }, { status: 502 });
    }

    const res = await withRetry(() =>
      fetch(`${baseUrl()}/v2/checkout/orders`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          "PayPal-Request-Id": orderId ?? `ascend-${payable.product.id}`,
        },
        body: JSON.stringify({
          intent: "CAPTURE",
          purchase_units: [
            {
              amount: {
                currency_code: payable.currency.toUpperCase(),
                value: (payable.amountCents / 100).toFixed(2),
              },
              description: payable.product.title,
              custom_id: orderId ?? payable.product.id,
            },
          ],
        }),
      }),
    );
    const data = await res.json();
    if (!res.ok) {
      return NextResponse.json({ error: data?.message ?? "PayPal order creation failed" }, { status: 502 });
    }
    return NextResponse.json({ orderId: data.id });
  }

  // ── capture ─────────────────────────────────────────────────────
  if (body.action === "capture") {
    if (!body.orderId) return NextResponse.json({ error: "Missing orderId." }, { status: 400 });

    let token: string;
    try {
      token = await paypalAccessToken();
    } catch (e) {
      return NextResponse.json({ error: (e as Error).message }, { status: 502 });
    }

    const res = await withRetry(() =>
      fetch(`${baseUrl()}/v2/checkout/orders/${body.orderId}/capture`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      }),
    );
    const data = await res.json();
    if (!res.ok) {
      return NextResponse.json({ error: data?.message ?? "PayPal capture failed" }, { status: 502 });
    }

    try {
      await markOrderPaid(body.orderId, "paypal");
    } catch {
      // webhook is the source of truth for paid status
    }
    return NextResponse.json({ captured: true });
  }

  return NextResponse.json({ error: "Unknown action." }, { status: 400 });
}
