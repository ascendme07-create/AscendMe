import { products, type Product } from "@/data/products/products";

export type Provider = "stripe" | "paypal" | "pioneer" | "bank";

export const PROVIDERS: Provider[] = ["stripe", "paypal", "pioneer", "bank"];

export const PROVIDER_LABELS: Record<Provider, string> = {
  stripe: "Card (Stripe)",
  paypal: "PayPal",
  pioneer: "Pioneer",
  bank: "Bank Transfer",
};

/**
 * Resolve a product id to its payable representation.
 * Prices are stored in whole dollars on the Product; we convert to cents
 * once here so every provider receives an integer amount.
 */
export function getProduct(id: string): Product | null {
  return products.find((p) => p.id === id) ?? null;
}

export interface Payable {
  product: Product;
  amountCents: number;
  currency: string;
}

export function getPayable(id: string): Payable | null {
  const product = getProduct(id);
  if (!product) return null;
  return {
    product,
    amountCents: Math.round(product.price * 100),
    currency: product.currency.toLowerCase(),
  };
}

/* ── Which providers are configured right now ────────────────────────
 * A provider is only surfaced to the user if its required env vars exist.
 * This keeps the UI from crashing when half the integrations are unset —
 * the same env-guard discipline used in lib/auth/actions.ts.
 */

function has(value: string | undefined | null): value is string {
  return Boolean(value && value.trim().length > 0);
}

export function isStripeConfigured(): boolean {
  return has(process.env.STRIPE_SECRET_KEY);
}

export function isPaypalConfigured(): boolean {
  return (
    has(process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID) && has(process.env.PAYPAL_CLIENT_SECRET)
  );
}

export function isPioneerConfigured(): boolean {
  return has(process.env.PIONEER_PAY_LINK);
}

export function isBankConfigured(): boolean {
  return has(process.env.BANK_ACCOUNT_DETAILS);
}

export function configuredProviders(): Provider[] {
  return PROVIDERS.filter((p) => {
    switch (p) {
      case "stripe":
        return isStripeConfigured();
      case "paypal":
        return isPaypalConfigured();
      case "pioneer":
        return isPioneerConfigured();
      case "bank":
        return isBankConfigured();
    }
  });
}

/** Is the whole payments layer able to persist orders? */
export function isOrdersEnabled(): boolean {
  return has(process.env.SUPABASE_SERVICE_ROLE_KEY);
}

/** The admin email gate for /admin/orders. */
export function adminEmail(): string | undefined {
  return process.env.ADMIN_EMAIL?.trim();
}
