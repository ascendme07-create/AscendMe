import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/lib/auth/actions";
import { SignOutButton } from "@/components/dashboard/SignOutButton";

const blueprints = [
  { name: "Wealth Blueprint", description: "Build financial confidence.", href: "/checkout/wealth-blueprint" },
  { name: "Health Blueprint", description: "Strengthen body and mind.", href: "/checkout/health-blueprint" },
  { name: "Relationships Blueprint", description: "Build stronger connections.", href: "/checkout/relationships-blueprint" },
];

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const name =
    (user?.user_metadata?.name as string | undefined) ??
    user?.email?.split("@")[0] ??
    "there";

  return (
    <section className="min-h-screen bg-[#08111f] text-white">
      <header className="flex items-center justify-between px-6 py-6">
        <p className="text-sm text-slate-400">
          Signed in as{" "}
          <span className="text-[#D4AF37]">{user?.email}</span>
        </p>
        <form action={signOut}>
          <SignOutButton />
        </form>
      </header>

      <div className="px-6">
        <h2 className="text-4xl font-bold">Welcome back, {name}.</h2>
        <p className="mt-4 text-lg text-slate-400">
          Your 90-day transformation starts here. Select a Blueprint to begin.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {blueprints.map((bp) => (
            <a
              key={bp.name}
              href={bp.href}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition hover:border-[#D4AF37]/40 hover:bg-white/[0.06]"
            >
              <h3 className="text-xl font-semibold">{bp.name}</h3>
              <p className="mt-2 text-sm text-slate-400">{bp.description}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
