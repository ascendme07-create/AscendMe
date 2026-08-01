import Link from "next/link";
import Container from "@/components/ui/primitives/Container";
import { FadeIn } from "@/components/animations";
import { ecosystemApps } from "@/data/ecosystem/apps";

/**
 * Ecosystem — AscendMe is the host platform; satellite apps live on it.
 * EltrackMe is the first. Future apps are one row in data/ecosystem/apps.ts.
 *
 * Integration today is a deep link + honest framing. Live apps link out;
 * coming-soon apps surface honestly with no "notify me" theater.
 */
export default function Ecosystem() {
  return (
    <section id="ecosystem" className="relative py-32">
      <Container>
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              The Empire
            </span>
            <h2 className="mt-4 text-4xl font-bold text-white md:text-5xl">
              More Than a Blueprint
            </h2>
            <p className="mt-4 text-lg text-slate-400">
              AscendMe is the host. The Blueprints are the system; these are the
              apps that make the system run itself. The first is on the way.
            </p>
          </div>
        </FadeIn>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ecosystemApps.map((app, index) => {
            const live = app.status === "live";
            const inner = (
              <div className="group relative h-full overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] p-8 transition hover:border-white/20 hover:bg-white/[0.06]">
                <div
                  className={`mb-4 inline-flex rounded-full bg-gradient-to-r ${app.gradient} px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-black`}
                >
                  {app.name}
                </div>

                <p className="text-lg font-semibold text-white">{app.tagline}</p>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {app.description}
                </p>

                <div className="mt-6 flex items-center gap-2 text-xs">
                  <span
                    className={`rounded-full border px-2 py-0.5 font-medium ${
                      live
                        ? "border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#D4AF37]"
                        : "border-white/10 bg-white/5 text-slate-400"
                    }`}
                  >
                    {live ? "Live · an AscendMe product" : "Coming soon"}
                  </span>
                </div>
              </div>
            );

            return (
              <FadeIn key={app.id} delay={index * 0.1}>
                {live ? (
                  <Link href={app.href} className="block h-full">
                    {inner}
                  </Link>
                ) : (
                  // Coming-soon apps are inert — no fake "notify me" CTA, no
                  // invented launch date. Honest until the app ships.
                  inner
                )}
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
