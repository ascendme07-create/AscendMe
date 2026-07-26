import { NextResponse } from "next/server";
import { isPioneerConfigured, getPayable } from "@/lib/payments/config";
import { createOrder } from "@/lib/orders";
import { getRequestUser } from "@/lib/auth/user";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!isPioneerConfigured()) {
    return NextResponse.json({ error: "Pioneer is not configured." }, { status: 503 });
  }

  const formData = await request.formData();
  const productId = String(formData.get("productId") ?? "");
  const payable = getPayable(productId);
  if (!payable) {
    return NextResponse.redirect(
      new URL("/?error=" + encodeURIComponent("Unknown product."), request.url),
    );
  }

  const user = await getRequestUser();
  const reference = `PION-${payable.product.id.toUpperCase()}-${shortCode()}`;

  try {
    await createOrder({
      userId: user?.id ?? null,
      email: user?.email ?? null,
      productId: payable.product.id,
      productTitle: payable.product.title,
      amountCents: payable.amountCents,
      currency: payable.currency,
      provider: "pioneer",
      externalSessionId: reference,
    });
  } catch {
    // storage optional — proceed to redirect
  }

  const payLink = process.env.PIONEER_PAY_LINK!;
  const url = new URL(payLink);
  url.searchParams.set("ref", reference);

  return NextResponse.redirect(url, 303);
}

function shortCode() {
  // Route handlers run at request time — Math.random is fine here.
  return Math.random().toString(36).slice(2, 8).toUpperCase();
}
