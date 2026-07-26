"use client";

import { useActionState } from "react";
import Link from "next/link";
import Container from "@/components/ui/primitives/Container";
import { signUp, type AuthState } from "@/lib/auth/actions";

const initialState: AuthState = {};

export default function SignupPage() {
  const [state, formAction, pending] = useActionState(signUp, initialState);
  const confirmed = Boolean(state?.message) && !state?.error;

  return (
    <section className="relative min-h-screen bg-[#08111f] text-white">
      <Container>
        <div className="mx-auto max-w-md py-32">
          <h1 className="text-4xl font-bold">Create Account</h1>
          <p className="mt-4 text-slate-400">
            Begin your 90-day transformation today.
          </p>

          {confirmed ? (
            <div className="mt-8 rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-4 py-6 text-center">
              <p className="text-sm text-[#F7D66A]">
                {state?.message}
              </p>
              <p className="mt-2 text-xs text-slate-400">
                Already confirmed?{" "}
                <Link href="/auth/login" className="text-[#D4AF37] hover:underline">
                  Sign in
                </Link>
              </p>
            </div>
          ) : (
            <form action={formAction} className="mt-8 space-y-4">
              <div>
                <label htmlFor="name" className="sr-only">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Name"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm placeholder:text-slate-500 focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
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
                  autoComplete="new-password"
                  required
                  minLength={6}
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
                {pending ? "Creating account…" : "Get Started"}
              </button>
            </form>
          )}

          {!confirmed ? (
            <p className="mt-6 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <Link href="/auth/login" className="text-[#D4AF37] hover:underline">
                Sign in
              </Link>
            </p>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
