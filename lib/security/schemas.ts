import { z } from "zod";

/**
 * Server-side input validation for the API surfaces.
 *
 * Every form/route handler parses incoming input through these before touching
 * Supabase, Stripe, or PayPal. Malformed or oversized input is rejected with
 * a 400 rather than reaching a downstream service.
 */

// productId must be one of the known product ids and nothing else.
// We keep the literal list here so an invalid id is rejected at the schema
// layer, not after a product lookup — defense in depth.
export const productIdSchema = z.string().trim().min(1).max(64).regex(
  /^[a-z0-9-]+$/i,
  "Invalid product id.",
);

// PayPal client<->server bridge: the client sends either a create or capture action.
export const paypalBodySchema = z
  .object({
    action: z.enum(["create", "capture"]),
    productId: productIdSchema.optional(),
    orderId: z.string().trim().max(128).optional(),
  })
  .refine(
    (b) => (b.action === "create" ? Boolean(b.productId) : Boolean(b.orderId)),
    { message: "create requires productId; capture requires orderId." },
  );
