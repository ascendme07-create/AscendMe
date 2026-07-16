import Container from "@/components/ui/primitives/Container";
import { FadeIn } from "@/components/animations";
import FeatureCard from "./FeatureCard";
import { features } from "@/data/marketing/features";

export default function Features() {
  return (
    <section id="features" className="relative py-32">
      <Container>
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              Why AscendMe
            </span>
            <h2 className="mt-4 text-4xl font-bold text-white md:text-5xl">
              Built Differently, On Purpose.
            </h2>
            <p className="mt-4 text-lg text-slate-400">
              Most tools solve one problem. AscendMe was designed to bring
              every part of your growth into one focused system.
            </p>
          </div>
        </FadeIn>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <FadeIn key={feature.id} delay={index * 0.06}>
              <FeatureCard feature={feature} />
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
