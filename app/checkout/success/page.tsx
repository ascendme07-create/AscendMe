import Link from "next/link";
import Container from "@/components/ui/primitives/Container";

export default function CheckoutSuccessPage() {
  return (
    <section className="relative min-h-screen bg-[#08111f] text-white">
      <Container>
        <div className="mx-auto max-w-md py-32 text-center">
          <span className="inline-flex rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#D4AF37]">
            Payment Received
          </span>
          <h1 className="mt-8 text-4xl font-bold">You&rsquo;re in.</h1>
          <p className="mt-4 text-slate-400">
            Thank you for joining AscendMe. Your payment is being confirmed —
            if it isn&rsquo;t reflected on your dashboard yet, give it a moment for the webhook to arrive.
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
