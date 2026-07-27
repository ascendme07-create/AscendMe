import Link from "next/link";
import { blueprintList, type Blueprint } from "@/data/blueprints";

export const dynamic = "force-dynamic";

const pillarGradients: Record<Blueprint["id"], string> = {
  wealth: "from-[#D4AF37] to-[#F7D66A]",
  health: "from-[#2ECC71] to-[#73F5A5]",
  relationships: "from-[#F26A8D] to-[#FFB2C4]",
};

export default function BlueprintsPage() {
  return (
    <section className="min-h-screen bg-[#08111f] text-white">
      <div className="px-6 py-16">
        <Link href="/dashboard" className="text-sm text-slate-400 hover:text-[#D4AF37]">
          ← Back to your board
        </Link>
        <h1 className="mt-6 text-4xl font-bold">Your Blueprints</h1>
        <p className="mt-3 max-w-2xl text-slate-400">
          Three 90-day systems — Wealth, Health, and Relationships. Each one is
          built to run on autopilot by day 90, not to peak and fade.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {blueprintList.map((bp) => {
            const available = bp.status === "available";
            const inner = (
              <div
                className={`group relative overflow-hidden rounded-2xl border p-8 transition ${
                  available
                    ? "border-white/10 bg-white/[0.03] hover:border-[#D4AF37]/40 hover:bg-white/[0.06] h-full"
                    : "border-white/5 bg-white/[0.01] opacity-70 h-full"
                }`}
              >
                <div
                  className={`mb-4 inline-flex rounded-full bg-gradient-to-r ${pillarGradients[bp.id]} px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-black`}
                >
                  {bp.title}
                </div>
                <p className="text-lg font-semibold text-white">{bp.tagline}</p>
                <p className="mt-3 text-sm text-slate-400">{bp.promise}</p>

                <div className="mt-6 flex items-center gap-2 text-xs">
                  <span
                    className={`rounded-full border px-2 py-0.5 font-medium ${
                      available
                        ? "border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#D4AF37]"
                        : "border-white/10 bg-white/5 text-slate-400"
                    }`}
                  >
                    {available
                      ? `${bp.modules.length} modules · available`
                      : "Shipping in Edition 1"}
                  </span>
                </div>
              </div>
            );

            return available ? (
              <Link key={bp.id} href={`/blueprints/${bp.id}`} className="block h-full">
                {inner}
              </Link>
            ) : (
              <div key={bp.id}>{inner}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
