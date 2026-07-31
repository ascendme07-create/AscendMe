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

/* ── Placeholder guard ───────────────────────────────────────────────
 * A value like "PASTE_..._HERE" is non-empty, so the `has()` check above
 * treats the provider as configured — and it then crashes at runtime when
 * the provider actually tries to use the bogus key (e.g. PayPal's SDK
 * refuses to load for client-id=PASTE_PAYPAL_CLIENT_ID_HERE). This guard
 * logs a clear warning the moment the server boots or hot-reloads, so a
 * leftover placeholder announces itself next to the error it would cause
 * instead of silently surfacing a broken provider.
 *
 * It only scans the env vars owned by this module, runs once per process,
 * and is dev-only in spirit — harmless in production, where real keys
 * would never match.
 */
const PLACEHOLDER_RE = /\bPASTE_[A-Z0-9_]*_HERE\b/i;

const ENV_NAMES_OWNED = [
  "STRIPE_SECRET_KEY",
  "NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY",
  "STRIPE_WEBHOOK_SECRET",
  "NEXT_PUBLIC_PAYPAL_CLIENT_ID",
  "PAYPAL_CLIENT_SECRET",
  "PAYPAL_WEBHOOK_ID",
  "PIONEER_PAY_LINK",
  "BANK_ACCOUNT_DETAILS",
  "SUPABASE_SERVICE_ROLE_KEY",
  "ADMIN_EMAIL",
];

let placeholderWarned = false;

export function warnOnPlaceholders(): void {
  if (placeholderWarned) return;
  placeholderWarned = true;

  const hits = ENV_NAMES_OWNED.filter((name) => {
    const value = process.env[name];
    return has(value) && PLACEHOLDER_RE.test(value);
  });

  if (hits.length === 0) return;

  const marks = hits.map((n) => `  • ${n}`).join("\n");
  console.warn(
    `\n⚠️  AscendMe: ${hits.length} payment/env var(s) still contain a "PASTE_…_HERE" placeholder.\n` +
      `Their providers will be treated as configured but will crash at runtime. Edit .env.local and replace the placeholders with real keys (or leave the value blank to hide the provider):\n${marks}\n`,
  );
}

warnOnPlaceholders();
