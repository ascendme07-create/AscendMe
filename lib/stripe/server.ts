/**
 * Server-only Stripe client wrapper.
 * The `stripe` package is imported lazily so missing-keys builds don't hard-fail
 * at module load; instead `getStripe()` throws only when actually called.
 */
import type Stripe from "stripe";

let cached: Stripe | undefined;

export function isStripeConfigured(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY);
}

export function getStripe(): Stripe {
  if (cached) return cached;

  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret) {
    throw new Error("Stripe is not configured. Set STRIPE_SECRET_KEY in .env.local.");
  }

  // Lazy require keeps the package out of the build when unused; this is a
  // server-only module so CommonJS require is safe under Next 16.
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const StripeModule = require("stripe");
  const StripeConstructor: typeof Stripe = StripeModule.default ?? StripeModule;
  // Let the SDK pick its default API version rather than pinning a string
  // that may mismatch the installed package's expected TS literal types.
  const client = new StripeConstructor(secret);
  cached = client;
  return client;
}
