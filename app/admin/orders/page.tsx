import Container from "@/components/ui/primitives/Container";
import { requireAdmin, reconcile } from "@/lib/orders.actions";
import { getOrdersForAdmin, type OrderRow } from "@/lib/orders";
import { isOrdersEnabled } from "@/lib/payments/config";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  await requireAdmin();

  const orders = isOrdersEnabled() ? await getOrdersForAdmin() : [];

  return (
    <section className="min-h-screen bg-[#08111f] text-white">
      <Container>
        <div className="mx-auto max-w-5xl py-16">
          <h1 className="text-4xl font-bold">Orders</h1>
          <p className="mt-2 text-slate-400">
            Pending orders awaiting reconciliation. Mark paid once you&rsquo;ve confirmed the payment.
          </p>

          {!isOrdersEnabled() ? (
            <p className="mt-8 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
              Order storage isn&rsquo;t configured (missing service-role key). Run{" "}
              <code className="font-mono">supabase/orders.sql</code> and add{" "}
              <code className="font-mono">SUPABASE_SERVICE_ROLE_KEY</code> to .env.local.
            </p>
          ) : orders.length === 0 ? (
            <p className="mt-8 text-slate-500">No orders yet.</p>
          ) : (
            <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
              <table className="w-full text-sm">
                <thead className="bg-white/[0.04] text-left text-xs uppercase tracking-wider text-slate-400">
                  <tr>
                    <th className="px-4 py-3">Product</th>
                    <th className="px-4 py-3">Provider</th>
                    <th className="px-4 py-3">Amount</th>
                    <th className="px-4 py-3">Reference</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Created</th>
                    <th className="px-4 py-3">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <OrderRowView key={order.id} order={order} />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

function OrderRowView({ order }: { order: OrderRow }) {
  const amount = (order.amount_cents / 100).toFixed(2);
  const created = new Date(order.created_at).toLocaleString();

  return (
    <tr className="border-t border-white/5 text-slate-300">
      <td className="px-4 py-3">
        <div className="font-medium text-white">{order.product_title}</div>
        <div className="text-xs text-slate-500">{order.email ?? "guest"}</div>
      </td>
      <td className="px-4 py-3 capitalize">{order.provider}</td>
      <td className="px-4 py-3">
        ${amount} <span className="text-xs text-slate-500">{order.currency}</span>
      </td>
      <td className="px-4 py-3 font-mono text-xs text-slate-400">
        {order.external_session_id ?? "—"}
      </td>
      <td className="px-4 py-3">
        <StatusBadge status={order.status} />
      </td>
      <td className="px-4 py-3 text-xs text-slate-500">{created}</td>
      <td className="px-4 py-3">
        {order.status === "pending" ? (
          <form action={reconcile.bind(null, order.id, "paid")}>
            <button
              type="submit"
              className="rounded-full bg-[#D4AF37] px-4 py-1.5 text-xs font-semibold text-black transition hover:brightness-110"
            >
              Mark paid
            </button>
          </form>
        ) : (
          <span className="text-xs text-slate-600">—</span>
        )}
      </td>
    </tr>
  );
}

function StatusBadge({ status }: { status: OrderRow["status"] }) {
  const colors: Record<OrderRow["status"], string> = {
    pending: "border-amber-500/30 bg-amber-500/10 text-amber-300",
    paid: "border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]",
    failed: "border-red-500/30 bg-red-500/10 text-red-300",
    refunded: "border-white/20 bg-white/5 text-slate-300",
  };
  return (
    <span className={`rounded-full border px-2 py-0.5 text-xs font-medium capitalize ${colors[status]}`}>
      {status}
    </span>
  );
}
