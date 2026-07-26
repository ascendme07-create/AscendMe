import { NextResponse } from "next/server";
import { getStripe, isStripeConfigured } from "@/lib/stripe/server";
import { markOrderPaid } from "@/lib/orders";

export async function POST(request: Request) {
  if (!isStripeConfigured()) {
    return NextResponse.json({ error: "Stripe not configured" }, { status: 503 });
  }

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const signature = request.headers.get("stripe-signature");

  if (!webhookSecret || !signature) {
    return NextResponse.json({ error: "Missing signature or webhook secret" }, { status: 400 });
  }

  // Stripe needs the RAW request body — formData/json would corrupt the signature.
  const rawBody = await request.text();
  const stripe = getStripe();

  let event;
  try {
    event = await stripe.webhooks.constructEventAsync(rawBody, signature, webhookSecret);
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const sessionId = typeof session === "object" && session && "id" in session ? (session as { id: string }).id : null;
    if (sessionId) {
      try {
        await markOrderPaid(sessionId, "stripe");
      } catch {
        // Logged in observability later; for now swallow to honor webhook idempotency.
      }
    }
  }

  return NextResponse.json({ received: true });
}
