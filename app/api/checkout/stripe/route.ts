import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { getStripe, isStripeConfigured } from "@/lib/stripe/server";
import { getPayable } from "@/lib/payments/config";
import { createOrder } from "@/lib/orders";
import { getRequestUser } from "@/lib/auth/user";
import { rateLimit } from "@/lib/security/rate-limit";
import { productIdSchema } from "@/lib/security/schemas";

export async function POST(request: Request) {
  // Pre-launch: raised to 100/min/IP so founding buyers never trip it, while an
  // abuse script still gets a 429 backstop. Lower again if abuse appears.
  const limited = rateLimit(request, { windowMs: 60_000, max: 100 });
  if (limited) {
    return NextResponse.json({ error: "Too many requests. Please slow down." }, { status: 429 });
  }

  if (!isStripeConfigured()) {
    return NextResponse.json({ error: "Stripe is not configured." }, { status: 503 });
  }

  const formData = await request.formData();
  const parsed = productIdSchema.safeParse(String(formData.get("productId") ?? ""));
  if (!parsed.success) {
    return NextResponse.redirect(
      new URL("/?error=" + encodeURIComponent("Invalid product."), request.url),
    );
  }
  const payable = getPayable(parsed.data);

  if (!payable) {
    return NextResponse.redirect(new URL("/?error=" + encodeURIComponent("Unknown product."), request.url));
  }

  const user = await getRequestUser();
  const headerList = await headers();
  const origin = headerList.get("origin") ?? new URL(request.url).origin;

  // Create the pending order first, so the webhook can match it by session id.
  let orderId: string | undefined;
  try {
    const order = await createOrder({
      userId: user?.id ?? null,
      email: user?.email ?? null,
      productId: payable.product.id,
      productTitle: payable.product.title,
      amountCents: payable.amountCents,
      currency: payable.currency,
      provider: "stripe",
    });
    orderId = order.id;
  } catch {
    // Storage optional — allow purchase to proceed even if orders aren't configured.
  }

  const stripe = getStripe();

  // Idempotency-Key: the Stripe SDK retries 5xx/409 internally (≤2× by
  // default), but without a key a retried `sessions.create` could create a
  // second Checkout Session — a duplicate, not a replay. Using the DB
  // `orderId` (when present) makes a post-blip retry reuse the same Stripe
  // object. `Stripe-` prefix keeps the id readable in the dashboard.
  const idempotencyKey = orderId ?? `ascend-stripe-${payable.product.id}`;

  let session;
  try {
    session = await stripe.checkout.sessions.create(
      {
        mode: "payment",
        line_items: [
          {
            quantity: 1,
            price_data: {
              currency: payable.currency,
              unit_amount: payable.amountCents,
              product_data: { name: payable.product.title },
            },
          },
        ],
        success_url: `${origin}/checkout/success`,
        cancel_url: `${origin}/checkout/${payable.product.id}`,
        metadata: {
          product_id: payable.product.id,
          order_id: orderId ?? "",
          user_id: user?.id ?? "",
        },
      },
      { idempotencyKey },
    );
  } catch {
    // Server-side Stripe errors (429/5xx after the SDK's own retries,
    // invalid request, network) surface here. Redirect with an error so the
    // buyer sees a message rather than a 500 crash.
    return NextResponse.redirect(
      new URL(
        `/checkout/${payable.product.id}?error=` +
          encodeURIComponent("Could not start Stripe checkout. Please try again."),
        request.url,
      ),
    );
  }

  if (!session.url) {
    return NextResponse.redirect(
      new URL(`/checkout/${payable.product.id}?error=` + encodeURIComponent("Could not start Stripe checkout."), request.url),
    );
  }

  return NextResponse.redirect(session.url, 303);
}
