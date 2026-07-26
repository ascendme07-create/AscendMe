import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/ui/primitives/Container";
import PayPalButtons from "@/components/checkout/PayPalButtons";
import { getPayable, configuredProviders, isOrdersEnabled, PROVIDER_LABELS, type Provider } from "@/lib/payments/config";

export const dynamic = "force-dynamic";

export default async function CheckoutPage({
  params,
  searchParams,
}: {
  params: Promise<{ productId: string }>;
  searchParams: Promise<{ pending?: string; ref?: string; error?: string }>;
}) {
  const { productId } = await params;
  const payable = getPayable(productId);

  if (!payable) notFound();

  const sp = await searchParams;
  const providers = configuredProviders();

  return (
    <section className="relative min-h-screen bg-[#08111f] text-white">
      <Container>
        <div className="mx-auto max-w-xl py-24">
          <Link href="/#pricing" className="text-sm text-slate-400 hover:text-[#D4AF37]">
            ← Back to pricing
          </Link>

          <h1 className="mt-6 text-4xl font-bold">Checkout</h1>
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
              {payable.product.type}
            </p>
            <h2 className="mt-2 text-2xl font-bold">{payable.product.title}</h2>
            <p className="mt-2 text-sm text-slate-400">{payable.product.description}</p>
            <div className="mt-4 flex items-end gap-2">
              <span className="text-4xl font-bold">${payable.product.price}</span>
              <span className="mb-1 text-sm text-slate-500">{payable.product.currency}</span>
            </div>
          </div>

          <p className="mt-8 text-xs uppercase tracking-[0.3em] text-slate-500">
            Choose a payment method
          </p>

          {sp.error ? (
            <p role="alert" className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">
              {decodeURIComponent(sp.error)}
            </p>
          ) : null}

          {sp.pending ? (
            <div className="mt-6 rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-4 py-6">
              <p className="text-sm text-[#F7D66A]">
                Your pending order was recorded. Reference code:{" "}
                <span className="font-mono font-semibold">{sp.ref ?? sp.pending}</span>
              </p>
              <p className="mt-2 text-xs text-slate-400">
                We&rsquo;ll reconcile your payment and unlock your access once it&rsquo;s received.
              </p>
            </div>
          ) : null}

          {providers.length === 0 ? (
            <p className="mt-6 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-6 text-sm text-slate-400">
              Payments aren&rsquo;t configured yet. Add your provider keys to{" "}
              <span className="font-mono">.env.local</span> to enable checkout.
            </p>
          ) : null}

          {!isOrdersEnabled() ? (
            <p className="mt-4 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
              Order storage isn&rsquo;t configured (no service-role key). Payments will work but won&rsquo;t be recorded.
            </p>
          ) : null}

          <div className="mt-6 space-y-4">
            {providers.map((provider) => (
              <MethodCard key={provider} provider={provider} productId={productId} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function MethodCard({ provider, productId }: { provider: Provider; productId: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <p className="text-sm font-semibold text-white">{PROVIDER_LABELS[provider]}</p>

      {provider === "stripe" && (
        <form action="/api/checkout/stripe" method="post" className="mt-3">
          <input type="hidden" name="productId" value={productId} />
          <button
            type="submit"
            className="w-full rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F7D66A] px-6 py-3 text-sm font-semibold text-black transition hover:scale-[1.01]"
          >
            Pay with card
          </button>
        </form>
      )}

      {provider === "paypal" && (
        <div className="mt-3">
          <PayPalButtons productId={productId} amountCents={priceFor(productId)} />
        </div>
      )}

      {provider === "pioneer" && (
        <form action="/api/checkout/pioneer" method="post" className="mt-3">
          <input type="hidden" name="productId" value={productId} />
          <button
            type="submit"
            className="w-full rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Pay via Pioneer
          </button>
        </form>
      )}

      {provider === "bank" && (
        <form action="/api/checkout/bank" method="post" className="mt-3">
          <input type="hidden" name="productId" value={productId} />
          <button
            type="submit"
            className="w-full rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Get bank details & reference
          </button>
        </form>
      )}
    </div>
  );
}

function priceFor(productId: string): number {
  return getPayable(productId)?.amountCents ?? 0;
}
