import Container from "@/components/ui/primitives/Container";
import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";
import { FadeIn } from "@/components/animations";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">

      <HeroBackground />

      <Container>

        <FadeIn>
          <HeroContent />
        </FadeIn>

      </Container>

    </section>
  );
}