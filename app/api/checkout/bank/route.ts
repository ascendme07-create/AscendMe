import { NextResponse } from "next/server";
import { isBankConfigured, getPayable } from "@/lib/payments/config";
import { createOrder } from "@/lib/orders";
import { getRequestUser } from "@/lib/auth/user";
import { rateLimit } from "@/lib/security/rate-limit";
import { productIdSchema } from "@/lib/security/schemas";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  // Pre-launch: raised to 100/min/IP so founding buyers never trip it, while an
  // abuse script still gets a 429 backstop. Lower again if abuse appears.
  const limited = rateLimit(request, { windowMs: 60_000, max: 100 });
  if (limited) {
    return NextResponse.json({ error: "Too many requests. Please slow down." }, { status: 429 });
  }

  if (!isBankConfigured()) {
    return NextResponse.json({ error: "Bank transfer is not configured." }, { status: 503 });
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
    return NextResponse.redirect(
      new URL("/?error=" + encodeURIComponent("Unknown product."), request.url),
    );
  }

  const user = await getRequestUser();
  const reference = `BANK-${payable.product.id.toUpperCase()}-${shortCode()}`;

  try {
    await createOrder({
      userId: user?.id ?? null,
      email: user?.email ?? null,
      productId: payable.product.id,
      productTitle: payable.product.title,
      amountCents: payable.amountCents,
      currency: payable.currency,
      provider: "bank",
      externalSessionId: reference,
    });
  } catch {
    // storage optional
  }

  return NextResponse.redirect(
    new URL(`/checkout/${payable.product.id}?pending=bank&ref=${reference}`, request.url),
    303,
  );
}

function shortCode() {
  return Math.random().toString(36).slice(2, 8).toUpperCase();
}
