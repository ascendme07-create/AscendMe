import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/lib/auth/actions";
import { SignOutButton } from "@/components/dashboard/SignOutButton";

const blueprints = [
  {
    name: "Wealth Blueprint",
    description: "Practical systems for budgeting, saving, investing, and income growth.",
    status: "Shipping first",
  },
  {
    name: "Health Blueprint",
    description: "Sustainable routines for movement, nutrition, sleep, and wellbeing.",
    status: "Queued for Edition 1",
  },
  {
    name: "Relationships Blueprint",
    description: "Stronger communication, trust, and meaningful connections.",
    status: "Queued for Edition 1",
  },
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
          Welcome as a founding member. Your Blueprints unlock as each one ships —
          thank you for building AscendMe with us.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {blueprints.map((bp) => (
            <div
              key={bp.name}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-8"
            >
              <h3 className="text-xl font-semibold">{bp.name}</h3>
              <p className="mt-2 text-sm text-slate-400">{bp.description}</p>
              <span
                className={`mt-6 inline-block rounded-full border px-3 py-1 text-xs font-medium ${
                  bp.status === "Shipping first"
                    ? "border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#D4AF37]"
                    : "border-white/10 bg-white/5 text-slate-400"
                }`}
              >
                {bp.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
