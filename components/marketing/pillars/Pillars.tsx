import Container from "@/components/ui/primitives/Container";
import { FadeIn } from "@/components/animations";
import PillarCard from "./PillarCard";
import { pillars } from "@/data/marketing/pillars";

export default function Pillars() {
  return (
    <section id="pillars" className="relative py-32">
      <Container>
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              The Framework
            </span>
            <h2 className="mt-4 text-4xl font-bold text-white md:text-5xl">
              Three Pillars. One System.
            </h2>
            <p className="mt-4 text-lg text-slate-400">
              Real progress happens when you improve the areas of life that
              matter most, together, not in isolation.
            </p>
          </div>
        </FadeIn>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {pillars.map((pillar, index) => (
            <FadeIn key={pillar.id} delay={index * 0.1}>
              <PillarCard pillar={pillar} />
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
