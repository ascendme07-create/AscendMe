"use client";

import { useActionState } from "react";
import Link from "next/link";
import Container from "@/components/ui/primitives/Container";
import { signIn, type AuthState } from "@/lib/auth/actions";

const initialState: AuthState = {};

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(signIn, initialState);

  return (
    <section className="relative min-h-screen bg-[#08111f] text-white">
      <Container>
        <div className="mx-auto max-w-md py-32">
          <h1 className="text-4xl font-bold">Sign In</h1>
          <p className="mt-4 text-slate-400">
            Access your AscendMe dashboard and continue your journey.
          </p>

          <form action={formAction} className="mt-8 space-y-4">
            <div>
              <label htmlFor="email" className="sr-only">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="Email"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm placeholder:text-slate-500 focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                placeholder="Password"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm placeholder:text-slate-500 focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            {state?.error ? (
              <p
                role="alert"
                className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300"
              >
                {state.error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={pending}
              className="w-full rounded-full bg-[#D4AF37] px-6 py-3 font-semibold text-black transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {pending ? "Signing in…" : "Continue"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            New here?{" "}
            <Link href="/auth/signup" className="text-[#D4AF37] hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </Container>
    </section>
  );
}
