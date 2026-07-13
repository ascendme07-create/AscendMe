import Link from "next/link";

export default function HeroActions() {
  return (
    <div className="mt-10 flex flex-wrap gap-4">

      <Link
        href="#pricing"
        className="rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F7D66A] to-[#D4AF37] px-8 py-4 font-semibold text-black transition hover:scale-105"
      >
        Get Started
      </Link>

      <Link
        href="#pillars"
        className="rounded-full border border-white/15 bg-white/5 px-8 py-4 text-white backdrop-blur transition hover:bg-white/10"
      >
        Explore
      </Link>

    </div>
  );
}