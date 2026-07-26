import Link from "next/link";
import Container from "@/components/ui/primitives/Container";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative py-32">
      <Container>
        <div className="relative overflow-hidden rounded-[32px] border border-[#D4AF37]/20 bg-gradient-to-br from-[#111827] via-[#0b1220] to-[#08111f] px-8 py-16 md:px-16">

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,.18),transparent_45%)]" />

          <div className="relative mx-auto max-w-3xl text-center">

            <span className="inline-flex rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#D4AF37]">
              Your Journey Starts Today
            </span>

            <h2 className="mt-8 text-5xl font-bold text-white md:text-6xl">
              Build the Life You Know You&apos;re Capable Of.
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-400">
              Start with a Blueprint today or unlock the complete Ascend Membership.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

              <Link
                href="/checkout/membership"
                className="rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F7D66A] px-8 py-4 font-semibold text-black transition hover:scale-[1.02]"
              >
                Join Membership
              </Link>

              <Link
                href="#pricing"
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                Explore Blueprints
                <ArrowRight className="h-4 w-4" />
              </Link>

            </div>

          </div>

        </div>
      </Container>
    </section>
  );
}