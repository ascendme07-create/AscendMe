import Logo from "@/components/ui/logo";
import HeroActions from "./HeroActions";

export default function HeroContent() {
  return (
    <div className="relative z-10 max-w-3xl">

      <Logo size={64} />

      <div className="mt-8 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.25em] text-slate-300 backdrop-blur">
        Wealth • Health • Relationships
      </div>

      <h1 className="mt-8 text-5xl font-bold leading-[0.95] tracking-tight text-white md:text-7xl">
        Build a Better You.
      </h1>

      <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-400">
        AscendMe combines practical guidance for building wealth,
        improving health & wellness, and strengthening relationships
        into one focused platform designed for consistent progress.
      </p>

      <HeroActions />

      <div className="mt-12 flex flex-wrap gap-6 text-sm text-slate-400">

        <div className="flex items-center gap-2">
          ✅ Instant Access
        </div>

        <div className="flex items-center gap-2">
          ✅ Lifetime Updates
        </div>

        <div className="flex items-center gap-2">
          ✅ Mobile Friendly
        </div>

      </div>

    </div>
  );
}