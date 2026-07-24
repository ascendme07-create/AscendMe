import Container from "@/components/ui/primitives/Container";
import { FadeIn } from "@/components/animations";
import { products } from "@/data/products/products";
import PricingCard from "./PricingCard";

export default function Pricing() {
  const featuredProduct = products.find((product) => product.featured);
  const blueprintProducts = products.filter((product) => !product.featured);

  return (
    <section id="pricing" className="relative py-32">
      <Container>
        <FadeIn>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              Choose Your Path
            </p>

            <h2 className="mt-4 text-4xl font-bold text-white md:text-5xl">
              Start Small. Or Ascend Fully.
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-400">
              Begin with the Blueprint that matters most today, or unlock the
              complete AscendMe system with the founding membership.
            </p>
          </div>
        </FadeIn>

        {featuredProduct && (
          <div className="mx-auto mt-16 max-w-3xl">
            <FadeIn delay={0.1}>
              <PricingCard product={featuredProduct} />
            </FadeIn>
          </div>
        )}

        <div className="mt-20">
          <FadeIn delay={0.2}>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                Individual Products
              </p>

              <h3 className="mt-4 text-3xl font-bold text-white">
                Prefer to Start With One Pillar?
              </h3>

              <p className="mt-4 text-slate-400">
                Choose the Blueprint that matches your current priority.
              </p>
            </div>
          </FadeIn>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {blueprintProducts.map((product, index) => (
              <FadeIn key={product.id} delay={0.25 + index * 0.08}>
                <PricingCard product={product} />
              </FadeIn>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
