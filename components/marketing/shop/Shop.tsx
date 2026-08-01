import Container from "@/components/ui/primitives/Container";
import { FadeIn } from "@/components/animations";
import { products } from "@/data/products/products";
import PricingCard from "@/components/marketing/pricing/PricingCard";

/**
 * Shop — standalone digital products (e-books, courses) sold on their own.
 * Not Blueprints, not the membership. Renders only `course` and `ebook`
 * products from the catalog, so the Shop is driven by data — add a product
 * to products.ts with type "ebook"|"course" and it surfaces here and flows
 * through the existing checkout/paywall automatically (PricingCard links to
 * /checkout/[id]). If the catalog has none, the section renders nothing.
 */
export default function Shop() {
  const shopProducts = products.filter(
    (product) => product.type === "ebook" || product.type === "course",
  );

  if (shopProducts.length === 0) return null;

  return (
    <section id="shop" className="relative py-32">
      <Container>
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              The Shop
            </p>
            <h2 className="mt-4 text-4xl font-bold text-white md:text-5xl">
              Take a Piece With You
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-400">
              Field guides and courses that extend the Blueprints — buy the one
              you need, no membership required.
            </p>
          </div>
        </FadeIn>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {shopProducts.map((product, index) => (
            <FadeIn key={product.id} delay={index * 0.08}>
              <PricingCard product={product} />
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
