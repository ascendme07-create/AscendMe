import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/lib/auth/actions";
import { SignOutButton } from "@/components/dashboard/SignOutButton";
import { blueprintList } from "@/data/blueprints";
import { ecosystemApps } from "@/data/ecosystem/apps";
import { entitledEcosystemApps } from "@/lib/ecosystem/access";

const pillarGradients: Record<string, string> = {
  wealth: "from-[#D4AF37] to-[#F7D66A]",
  health: "from-[#2ECC71] to-[#73F5A5]",
  relationships: "from-[#F26A8D] to-[#FFB2C4]",
};

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const name =
    (user?.user_metadata?.name as string | undefined) ??
    user?.email?.split("@")[0] ??
    "there";

  // Ecosystem entitlement: satellite apps this member can reach, from their
  // shared `orders` rows. A coming-soon app stays a teaser even when entitled.
  const entitledAppIds = new Set(
    user?.id ? (await entitledEcosystemApps(user.id)).map((a) => a.id) : [],
  );

  return (
    <section className="min-h-screen bg-[#08111f] text-white">
      <header className="flex items-center justify-between px-6 py-6">
        <p className="text-sm text-slate-400">
          Signed in as <span className="text-[#D4AF37]">{user?.email}</span>
        </p>
        <form action={signOut}>
          <SignOutButton />
        </form>
      </header>

      <div className="px-6">
        <h2 className="text-4xl font-bold">Welcome back, {name}.</h2>
        <p className="mt-4 text-lg text-slate-400">
          Welcome as a founding member. Your three Edition 1 Blueprints are live —
          Wealth, Health, and Relationships, each a 90-day system you run. Thank
          you for building AscendMe with us.
        </p>

        <div className="mt-6">
          <Link
            href="/blueprints"
            className="inline-block rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F7D66A] px-7 py-3 text-sm font-semibold text-black transition hover:scale-[1.02]"
          >
            Open my Blueprints
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {blueprintList.map((bp) => {
            const available = bp.status === "available";
            const inner = (
              <>
                <div
                  className={`mb-3 inline-flex rounded-full bg-gradient-to-r ${pillarGradients[bp.id] ?? "from-white to-slate-300"} px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-black`}
                >
                  {bp.title}
                </div>
                <p className="text-lg font-semibold text-white">{bp.tagline}</p>
                <p className="mt-2 text-sm text-slate-400">{bp.promise}</p>
                <div className="mt-6">
                  <span
                    className={`inline-block rounded-full border px-3 py-1 text-xs font-medium ${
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
              </>
            );

            return available ? (
              <Link
                key={bp.id}
                href={`/blueprints/${bp.id}`}
                className="block h-full rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition hover:border-[#D4AF37]/40 hover:bg-white/[0.06]"
              >
                {inner}
              </Link>
            ) : (
              <div
                key={bp.id}
                className="block h-full rounded-2xl border border-white/5 bg-white/[0.01] p-8 opacity-70"
              >
                {inner}
              </div>
            );
          })}
        </div>

        {/* Ecosystem — satellite apps on AscendMe (EltrackMe first). Entitlement
            is driven by the shared orders table; state is honest per app:
            live+entitled → Open; entitled+coming-soon → "you're first";
            not entitled → surfaces the membership that unlocks it. */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold">The ecosystem</h3>
          <p className="mt-2 text-sm text-slate-400">
            AscendMe is the host. These apps run alongside your Blueprints.
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {ecosystemApps.map((app) => {
              const entitled = entitledAppIds.has(app.id);
              const live = app.status === "live";
              const inner = (
                <>
                  <div
                    className={`mb-3 inline-flex rounded-full bg-gradient-to-r ${app.gradient} px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-black`}
                  >
                    {app.name}
                  </div>
                  <p className="text-base font-semibold text-white">{app.tagline}</p>
                  <p className="mt-2 text-sm text-slate-400">{app.description}</p>
                  <div className="mt-6">
                    <span
                      className={`inline-block rounded-full border px-3 py-1 text-xs font-medium ${
                        live
                          ? "border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#D4AF37]"
                          : "border-white/10 bg-white/5 text-slate-400"
                      }`}
                    >
                      {live
                        ? "Live · open"
                        : entitled
                          ? "You're first — coming soon"
                          : "Included with membership"}
                    </span>
                  </div>
                </>
              );

              return live && entitled ? (
                <Link
                  key={app.id}
                  href={app.href}
                  className="block h-full rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition hover:border-[#D4AF37]/40 hover:bg-white/[0.06]"
                >
                  {inner}
                </Link>
              ) : (
                <div
                  key={app.id}
                  className="block h-full rounded-2xl border border-white/5 bg-white/[0.01] p-8 opacity-80"
                >
                  {inner}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
