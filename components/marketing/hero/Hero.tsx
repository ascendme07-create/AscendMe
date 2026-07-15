import Container from "@/components/ui/primitives/Container";
import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";
import Blueprint from "./mockup";
import { FadeIn } from "@/components/animations";

export default function Hero() {
  return (
   <section className="relative flex min-h-screen items-center overflow-hidden pt-24 lg:pt-28">

      <HeroBackground />

      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">

          <FadeIn>
            <HeroContent />
          </FadeIn>

          <FadeIn delay={0.25}>
            <div className="flex justify-center lg:justify-end">
              <Blueprint />
            </div>
          </FadeIn>

        </div>
      </Container>

    </section>
  );
}