import Container from "@/components/ui/primitives/Container";
import { FadeIn } from "@/components/animations";
import { Button } from "@/components/ui/button";
import FoundingCard from "./FoundingCard";
import { foundingBenefits } from "@/data/marketing/founding";

export default function Founding() {
  return (
    <section id="founding" className="relative py-32">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <FadeIn>
            <span className="inline-flex rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">
              Early Access - Edition 1
            </span>

            <h2 className="mt-6 text-4xl font-bold leading-tight text-white md:text-5xl">
              Be One of the First to Ascend.
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-400">
              AscendMe is brand new. Edition 1 is limited to founding
              members who join before the platform opens to the public,
              locking in pricing and privileges that will not exist later.
            </p>

            <Button
              size="lg"
              className="mt-8 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F7D66A] px-8 text-black hover:opacity-90"
            >
              Become a Founding Member
            </Button>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="grid gap-4">
              {foundingBenefits.map((benefit) => (
                <FoundingCard key={benefit.title} {...benefit} />
              ))}
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
