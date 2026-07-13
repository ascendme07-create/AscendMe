import Navbar from "@/components/layout/navigation/Navbar";
import Logo from "@/components/ui/logo";
import { FadeIn, SlideUp, Floating } from "@/components/animations";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[var(--background)] pt-[72px]">

        {/* Hero Preview */}
        <section className="relative flex min-h-screen items-center overflow-hidden px-6">

          {/* Aurora Background Placeholder */}
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <div className="absolute left-[10%] top-[20%] h-[400px] w-[400px] rounded-full bg-yellow-400/10 blur-3xl" />
            <div className="absolute right-[15%] top-[30%] h-[350px] w-[350px] rounded-full bg-emerald-400/10 blur-3xl" />
            <div className="absolute bottom-[20%] left-[30%] h-[300px] w-[300px] rounded-full bg-rose-400/10 blur-3xl" />
          </div>

          <div className="mx-auto max-w-7xl relative z-10">

            <FadeIn delay={0.1}>
              <Logo size={64} />
            </FadeIn>

            <SlideUp delay={0.25}>
              <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs tracking-widest uppercase text-slate-400 backdrop-blur-sm">
                Wealth · Health & Wellness · Relationships
              </span>
            </SlideUp>

            <SlideUp delay={0.4}>
              <h1 className="mt-8 text-5xl md:text-7xl lg:text-8xl font-bold leading-none tracking-tight text-white">
                Build a Better You.
                <br />
                <span className="bg-gradient-to-r from-[#D4AF37] via-[#2ECC71] to-[#F26A8D] bg-clip-text text-transparent">
                  One Day at a Time.
                </span>
              </h1>
            </SlideUp>

            <SlideUp delay={0.55}>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-slate-400">
                Master your Wealth, improve your Health & Wellness, 
                and strengthen your Relationships through one practical, 
                beautifully designed system.
              </p>
            </SlideUp>

            <SlideUp delay={0.7}>
              <div className="mt-12 flex flex-wrap items-center gap-4">

                <a
                  href="#pricing"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F7D66A] to-[#D4AF37] px-8 py-4 text-base font-bold text-black transition-all hover:scale-105 hover:shadow-[0_0_28px_rgba(212,175,55,.38)]"
                >
                  Get Started Free
                </a>

                <a
                  href="#pillars"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-8 py-4 text-base font-medium text-white backdrop-blur-sm hover:bg-white/5 transition-all"
                >
                  Explore Blueprint
                </a>

              </div>
            </SlideUp>

            <Floating>
              <div className="mt-20 mx-auto max-w-md">
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-xl shadow-2xl shadow-black/20">
                  <div className="h-64 rounded-xl bg-gradient-to-br from-[#08111F] to-[#101827] flex items-center justify-center border border-white/5">
                    <p className="text-slate-500 text-sm">Blueprint Mockup</p>
                  </div>
                </div>
              </div>
            </Floating>

          </div>

        </section>

      </main>
    </>
  );
}