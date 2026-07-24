import Navbar from "@/components/layout/navigation/Navbar";
import Hero from "@/components/marketing/hero";
import Pillars from "@/components/marketing/pillars";
import Features from "@/components/marketing/features";
import Founding from "@/components/marketing/founding";
import Pricing from "@/components/marketing/pricing/Pricing";
import FAQ from "@/components/marketing/faq/FAQ";
import CTA from "@/components/marketing/cta";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Pillars />
        <Features />
        <Founding />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
