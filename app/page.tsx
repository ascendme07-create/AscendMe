import Navbar from "@/components/layout/navigation/Navbar";
import Hero from "@/components/marketing/hero";
import Pillars from "@/components/marketing/pillars";
import Ecosystem from "@/components/marketing/ecosystem/Ecosystem";
import Features from "@/components/marketing/features";
import Founding from "@/components/marketing/founding";
import Pricing from "@/components/marketing/pricing/Pricing";
import Shop from "@/components/marketing/shop/Shop";
import FAQ from "@/components/marketing/faq/FAQ";
import CTA from "@/components/marketing/cta";
import AdZone from "@/components/marketing/ads/AdZone";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Pillars />
        <Ecosystem />
        <Features />
        <Founding />
        <Pricing />
        <Shop />
        <FAQ />
        <AdZone />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
