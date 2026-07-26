import Link from "next/link";
import Container from "@/components/ui/primitives/Container";

export default function CheckoutPendingPage() {
  return (
    <section className="relative min-h-screen bg-[#08111f] text-white">
      <Container>
        <div className="mx-auto max-w-md py-32 text-center">
          <span className="inline-flex rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-300">
            Awaiting Payment
          </span>
          <h1 className="mt-8 text-4xl font-bold">Order placed.</h1>
          <p className="mt-4 text-slate-400">
            We&rsquo;ve recorded your pending order. Send your payment and we&rsquo;ll unlock access once it&rsquo;s received.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/dashboard"
              className="rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F7D66A] px-8 py-4 font-semibold text-black transition hover:scale-[1.02]"
            >
              Go to dashboard
            </Link>
            <Link
              href="/"
              className="rounded-full border border-white/10 bg-white/5 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              Back home
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
