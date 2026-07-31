import { NextResponse } from "next/server";
import { isPaypalConfigured } from "@/lib/payments/config";
import { markOrderPaid } from "@/lib/orders";
import { withRetry } from "@/lib/security/retry";

const SANDBOX_API = "https://api-m.sandbox.paypal.com";
const LIVE_API = "https://api-m.paypal.com";

function baseUrl() {
  return process.env.NEXT_PUBLIC_PAYPAL_ENV === "live" ? LIVE_API : SANDBOX_API;
}

async function paypalAccessToken() {
  const user = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;
  const pass = process.env.PAYPAL_CLIENT_SECRET;
  if (!user || !pass) throw new Error("PayPal client id/secret missing");

  const res = await withRetry(() => fetch(`${baseUrl()}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: "Basic " + Buffer.from(`${user}:${pass}`).toString("base64"),
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  }));
  const data = await res.json();
  if (!res.ok) throw new Error(`PayPal auth failed: ${data?.error_description ?? res.status}`);
  return data.access_token as string;
}

export async function POST(request: Request) {
  if (!isPaypalConfigured()) {
    return NextResponse.json({ error: "PayPal not configured" }, { status: 503 });
  }

  const webhookId = process.env.PAYPAL_WEBHOOK_ID;
  if (!webhookId) {
    return NextResponse.json({ error: "Missing PAYPAL_WEBHOOK_ID" }, { status: 400 });
  }

  // PayPal webhook verification needs the raw body + the transmission headers.
  const rawBody = await request.text();
  const headersMap: Record<string, string> = {};
  request.headers.forEach((value, key) => {
    headersMap[key] = value;
  });

  let token: string;
  try {
    token = await paypalAccessToken();
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 502 });
  }

  const verifyRes = await withRetry(() =>
    fetch(`${baseUrl()}/v1/notifications/verify-webhook-signature`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        auth_algo: headersMap["paypal-auth-algo"],
        cert_url: headersMap["paypal-cert-url"],
        transmission_id: headersMap["paypal-transmission-id"],
        transmission_sig: headersMap["paypal-transmission-sig"],
        transmission_time: headersMap["paypal-transmission-time"],
        webhook_id: webhookId,
        webhook_event: JSON.parse(rawBody),
      }),
    }),
  );
  const verifyData = await verifyRes.json();

  if (!verifyRes.ok || verifyData?.verification_status !== "SUCCESS") {
    return NextResponse.json({ error: "Invalid webhook signature" }, { status: 400 });
  }

  const event = JSON.parse(rawBody);
  const eventType: string = event?.event_type ?? "";

  if (eventType === "CHECKOUT.ORDER.APPROVED" || eventType === "PAYMENT.CAPTURE.COMPLETED") {
    const orderId: string | undefined = event?.resource?.id;
    if (orderId) {
      // If persisting the paid status fails, return 500 so PayPal redelivers
      // the event rather than dropping the update. Idempotency is safe: a
      // redelivery that re-runs after a prior success no-ops because
      // markOrderPaid filters on status="pending" (lib/orders.ts).
      try {
        await markOrderPaid(orderId, "paypal");
      } catch {
        return NextResponse.json(
          { error: "Failed to record paid status; PayPal should redeliver." },
          { status: 500 },
        );
      }
    }
  }

  return NextResponse.json({ received: true });
}
