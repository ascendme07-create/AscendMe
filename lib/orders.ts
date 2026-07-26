import { createAdminClient } from "@/lib/supabase/admin";
import { isOrdersEnabled } from "@/lib/payments/config";

export type OrderProvider = "stripe" | "paypal" | "pioneer" | "bank";
export type OrderStatus = "pending" | "paid" | "failed" | "refunded";

export interface OrderRow {
  id: string;
  user_id: string | null;
  email: string | null;
  product_id: string;
  product_title: string;
  amount_cents: number;
  currency: string;
  provider: OrderProvider;
  status: OrderStatus;
  external_session_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface NewOrder {
  userId?: string | null;
  email?: string | null;
  productId: string;
  productTitle: string;
  amountCents: number;
  currency: string;
  provider: OrderProvider;
  externalSessionId?: string | null;
}

/**
 * Insert a pending order. Webhooks later flip its status to `paid`.
 * If persistence isn't configured (no service role key) this throws so
 * the caller can surface a clear error rather than silently dropping the order.
 */
export async function createOrder(input: NewOrder): Promise<OrderRow> {
  if (!isOrdersEnabled()) {
    throw new Error(
      "Order storage is not configured. Add SUPABASE_SERVICE_ROLE_KEY and run supabase/orders.sql.",
    );
  }

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("orders")
    .insert({
      user_id: input.userId ?? null,
      email: input.email ?? null,
      product_id: input.productId,
      product_title: input.productTitle,
      amount_cents: input.amountCents,
      currency: input.currency,
      provider: input.provider,
      status: "pending",
      external_session_id: input.externalSessionId ?? null,
    })
    .select()
    .single();

  if (error) throw new Error(`Failed to create order: ${error.message}`);
  return data as OrderRow;
}

/** Mark an order paid by its external session id (Stripe session / PayPal order id). */
export async function markOrderPaid(
  externalSessionId: string,
  provider: OrderProvider,
): Promise<OrderRow | null> {
  if (!isOrdersEnabled()) return null;

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("orders")
    .update({ status: "paid" })
    .eq("external_session_id", externalSessionId)
    .eq("provider", provider)
    .eq("status", "pending")
    .select()
    .single();

  if (error) throw new Error(`Failed to mark order paid: ${error.message}`);
  return (data as OrderRow) ?? null;
}

/** Admin: list all orders, newest first. */
export async function getOrdersForAdmin(): Promise<OrderRow[]> {
  if (!isOrdersEnabled()) return [];

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(`Failed to list orders: ${error.message}`);
  return (data as OrderRow[]) ?? [];
}

/** Admin: list orders for one user (used to gate paid access later). */
export async function getOrdersForUser(userId: string): Promise<OrderRow[]> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("user_id", userId)
    .eq("status", "paid")
    .order("created_at", { ascending: false });

  if (error) return [];
  return (data as OrderRow[]) ?? [];
}

/** Admin: reconcile a pending manual (pioneer/bank) order to a given status. */
export async function reconcileOrder(
  orderId: string,
  status: OrderStatus,
): Promise<void> {
  if (!isOrdersEnabled()) return;
  const supabase = createAdminClient();
  const { error } = await supabase
    .from("orders")
    .update({ status })
    .eq("id", orderId);
  if (error) throw new Error(`Failed to reconcile order: ${error.message}`);
}
