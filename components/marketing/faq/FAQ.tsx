import Container from "@/components/ui/primitives/Container";
import { FadeIn } from "@/components/animations";
import FAQItem from "./FAQItem";
import { faqItems } from "@/data/marketing/faq";

export default function FAQ() {
  return (
    <section id="faq" className="relative py-32">
      <Container>
        <FadeIn>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              Questions Answered
            </p>

            <h2 className="mt-4 text-4xl font-bold text-white md:text-5xl">
              Everything You Need to Know.
            </h2>

            <p className="mt-5 text-lg text-slate-400">
              Clear answers before you choose your path.
            </p>
          </div>
        </FadeIn>

        <div className="mx-auto mt-14 grid max-w-3xl gap-4">
          {faqItems.map((item, index) => (
            <FadeIn key={item.question} delay={index * 0.06}>
              <FAQItem item={item} />
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
