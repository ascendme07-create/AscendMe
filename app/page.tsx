import Navbar from "@/components/layout/navigation/Navbar";
import Hero from "@/components/marketing/hero";
import Pillars from "@/components/marketing/pillars";
import Features from "@/components/marketing/features";
import Founding from "@/components/marketing/founding";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Pillars />
        <Features />
        <Founding />
      </main>
    </>
  );
}
