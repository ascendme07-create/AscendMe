import Link from "next/link";
import Container from "@/components/ui/primitives/Container";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

/**
 * Post-purchase retention surface.
 *
 * Members don't just pay — they stay. This page is the first thing a buyer sees
 * after Stripe/PayPal, so it grounds them in what they now own and how to get
 * into the platform:
 *  - Signed in  -> "you're in, go to your board" (member home).
 *  - Guest buy   -> honest "set up your account to access" + founding framing,
 *                   so a paid guest never feels locked out.
 *
 * A guest's Supabase auth session is NOT auto-created by Stripe, so we never
 * send guests straight to /dashboard (that would bounce to login and feel like
 * "I paid and got locked out"). They land here intentionally.
 */
export default async function CheckoutSuccessPage() {
  let signedIn = false;
  let email: string | null = null;

  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    signedIn = Boolean(user);
    email = user?.email ?? null;
  } catch {
    signedIn = false;
  }

  return (
    <section className="relative min-h-screen bg-[#08111f] text-white">
      <Container>
        <div className="mx-auto max-w-md py-32 text-center">
          <span className="inline-flex rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#D4AF37]">
            Payment Received
          </span>
          <h1 className="mt-8 text-4xl font-bold">You&rsquo;re a founding member of A.</h1>
          <p className="mt-4 text-slate-400">
            Welcome to AscendMe. You didn&rsquo;t just buy a product — you joined the
            people building Edition 1 with us. Your Blueprints are live now: Wealth,
            Health, and Relationships, each a 90-day system you run.
          </p>

          {signedIn ? (
            <div className="mt-10 space-y-3">
              <p className="text-sm text-slate-500">
                Signed in as <span className="text-[#D4AF37]">{email}</span>
              </p>
              <Link
                href="/dashboard"
                className="block rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F7D66A] px-8 py-4 font-semibold text-black transition hover:scale-[1.02]"
              >
                Go to your board
              </Link>
            </div>
          ) : (
            <div className="mt-10 space-y-3">
              <p className="text-sm text-slate-500">
                Create the account that holds your access — use the email you paid with.
              </p>
              <Link
                href="/auth/signup"
                className="block rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F7D66A] px-8 py-4 font-semibold text-black transition hover:scale-[1.02]"
              >
                Create your account
              </Link>
              <Link
                href="/auth/login"
                className="block rounded-full border border-white/10 bg-white/5 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                I already have an account
              </Link>
            </div>
          )}

          <p className="mt-10 text-xs text-slate-600">
            If this page hasn&rsquo;t updated to show your order, your payment webhook may
            still be arriving — give it a minute.
          </p>
        </div>
      </Container>
    </section>
  );
}
