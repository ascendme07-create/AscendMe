import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getBlueprint, type PillarId } from "@/data/blueprints";
import { getOrdersForUser } from "@/lib/orders";

export const dynamic = "force-dynamic";

// A product id maps to a pillar by convention: "wealth" → "wealth-blueprint".
// The $97 "membership" is the bundle that unlocks all three pillars.
function pillarProductId(pillarId: PillarId): string {
  return `${pillarId}-blueprint`;
}

export default async function BlueprintPage({
  params,
}: {
  params: Promise<{ pillarId: string }>;
}) {
  const { pillarId } = await params;
  const blueprint = getBlueprint(pillarId);
  if (!blueprint) notFound();

  // Auth gate: you must be signed in to read a Blueprint. The route is
  // reachable by URL (not only via the dashboard), so it enforces its own gate.
  let userId: string | null = null;
  try {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    userId = data.user?.id ?? null;
    if (!userId) redirect("/auth/login");
  } catch {
    redirect("/auth/login");
  }

  // Paywall: a Blueprint is read only by a member who paid for it. Entitlement
  // is granted by (a) the "membership" bundle ($97, all three pillars) or
  // (b) this pillar's own "{pillar}-blueprint" product ($19). Both surface as
  // `status: "paid"` order rows via getOrdersForUser (service-role read).
  // A logged-in user who owns neither is sent to buy the pillar product.
  const orders = await getOrdersForUser(userId);
  const entitled =
    orders.some((o) => o.product_id === "membership") ||
    orders.some((o) => o.product_id === pillarProductId(blueprint.id));
  if (!entitled) redirect(`/checkout/${pillarProductId(blueprint.id)}`);


  // Edition-1 honesty: an un-authored pillar cannot be read even by a member.
  // We reserve the route but point them at the honest "shipping" state instead
  // of inventing placeholder content.
  if (blueprint.status !== "available") {
    return (
      <section className="min-h-screen bg-[#08111f] text-white">
        <div className="mx-auto max-w-lg px-6 py-24 text-center">
          <Link href="/blueprints" className="text-sm text-slate-400 hover:text-[#D4AF37]">
            ← All Blueprints
          </Link>
          <h1 className="mt-8 text-4xl font-bold">{blueprint.title}</h1>
          <p className="mt-4 text-slate-400">{blueprint.tagline}</p>
          <p className="mt-10 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-8 text-sm text-slate-300">
            This Blueprint is part of Edition 1 and is being authored now. As a
            founding member you&rsquo;ll get it the moment it ships — and you have
            a voice in what it teaches. Thank you for building it with us.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#08111f] text-white">
      <div className="mx-auto max-w-2xl px-6 py-16">
        <Link href="/blueprints" className="text-sm text-slate-400 hover:text-[#D4AF37]">
          ← All Blueprints
        </Link>

        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
          90-day system
        </p>
        <h1 className="mt-2 text-4xl font-bold">{blueprint.title}</h1>
        <p className="mt-3 text-lg text-[#D4AF37]">{blueprint.tagline}</p>
        <p className="mt-5 leading-7 text-slate-300">{blueprint.promise}</p>

        <div className="mt-14 space-y-16">
          {blueprint.modules.map((module, mi) => (
            <article key={module.id}>
              <header className="border-l-2 border-[#D4AF37]/40 pl-5">
                <h2 className="text-2xl font-bold">{module.title}</h2>
                <p className="mt-2 text-sm text-slate-400">
                  <span className="text-slate-500">You&rsquo;ll be able to:</span>{" "}
                  {module.outcome}
                </p>
              </header>

              <div className="mt-8 space-y-10">
                {module.lessons.map((lesson, li) => (
                  <div key={lesson.id} className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                      Lesson {mi + 1}.{li + 1}
                    </p>
                    <h3 className="mt-1 text-xl font-semibold text-white">{lesson.title}</h3>
                    <p className="mt-2 text-sm text-slate-400">{lesson.summary}</p>

                    <div className="mt-5 space-y-5">
                      {lesson.sections.map((section, si) => (
                        <div key={si}>
                          <h4 className="text-sm font-semibold text-[#D4AF37]">{section.heading}</h4>
                          <p className="mt-2 leading-7 text-slate-200">{section.body}</p>
                        </div>
                      ))}
                    </div>

                    {lesson.exercise ? (
                      <div className="mt-6 rounded-xl border border-[#D4AF37]/20 bg-[#D4AF37]/[0.06] px-5 py-4">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                          This week&rsquo;s exercise
                        </p>
                        <p className="mt-2 text-sm leading-7 text-slate-200">{lesson.exercise}</p>
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <footer className="mt-20 border-t border-white/10 pt-10 text-center">
          <p className="text-sm text-slate-500">
            You&rsquo;ve reached the end of {blueprint.title}. The system now runs
            without your effort — protect it, and revisit your monthly card.
          </p>
          <Link
            href="/blueprints"
            className="mt-6 inline-block rounded-full border border-white/10 bg-white/5 px-8 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Your other Blueprints
          </Link>
        </footer>
      </div>
    </section>
  );
}
