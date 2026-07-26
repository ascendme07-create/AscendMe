"use client";

import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";

interface PayPalButtonsClientProps {
  productId: string;
  amountCents: number;
}

/**
 * PayPal Smart Buttons.
 * On approve the client tells our server to capture the order, then redirects.
 * The authoritative "paid" record comes from the PayPal webhook — capture here
 * just gives the user immediate feedback while the webhook lands.
 */
export default function PayPalButtonsClient({ productId, amountCents }: PayPalButtonsClientProps) {
  // The PayPal web client id is public (safe to ship to the browser).
  // The matching client SECRET stays server-side for capture, never prefixed NEXT_PUBLIC_.
  const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;

  return (
    <PayPalScriptProvider
      options={{ clientId: clientId ?? "", currency: "USD", intent: "capture" }}
    >
      <PayPalButtons
        style={{ layout: "vertical", color: "gold", shape: "pill", label: "pay" }}
        forceReRender={[productId, amountCents]}
        createOrder={async () => {
          const res = await fetch("/api/checkout/paypal", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action: "create", productId }),
          });
          const data = await res.json();
          if (!res.ok || !data.orderId) {
            throw new Error(data.error ?? "Failed to create PayPal order");
          }
          return data.orderId;
        }}
        onApprove={async (data) => {
          const res = await fetch("/api/checkout/paypal", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action: "capture", orderId: data.orderID, productId }),
          });
          if (res.ok) {
            window.location.href = "/checkout/success";
          } else {
            const err = await res.json().catch(() => ({}));
            window.location.href = `/checkout/${productId}?error=${encodeURIComponent(
              err.error ?? "PayPal capture failed",
            )}`;
          }
        }}
        onError={() => {
          window.location.href = `/checkout/${productId}?error=${encodeURIComponent(
            "PayPal could not be loaded. Please try another method.",
          )}`;
        }}
      />
    </PayPalScriptProvider>
  );
}
