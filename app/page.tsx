import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

export default function Home() {
  return (
    <main>
      <Section>
        <Container>
          <h1 className="text-5xl font-bold">
            AscendMe
          </h1>

          <p className="mt-4 text-slate-400">
            Our design system is officially alive.
          </p>
        </Container>
      </Section>
    </main>
  );
}