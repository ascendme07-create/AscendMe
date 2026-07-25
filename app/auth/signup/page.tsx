import Link from "next/link";
import Container from "@/components/ui/primitives/Container";

export default function SignupPage() {
  return (
    <section className="relative min-h-screen bg-[#08111f] text-white">
      <Container>
        <div className="mx-auto max-w-md py-32">
          <h1 className="text-4xl font-bold">Create Account</h1>
          <p className="mt-4 text-slate-400">
            Begin your 90-day transformation today.
          </p>
          
          <form className="mt-8 space-y-4">
            <input
              type="text"
              placeholder="Name"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm placeholder:text-slate-500"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm placeholder:text-slate-500"
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm placeholder:text-slate-500"
            />
            <button
              type="submit"
              className="w-full rounded-full bg-[#D4AF37] px-6 py-3 font-semibold text-black transition hover:brightness-110"
            >
              Get Started
            </button>
          </form>
          
          <p className="mt-6 text-center text-sm text-slate-500">
            Already have an account? <Link href="/auth/login" className="text-[#D4AF37] hover:underline">Sign in</Link>
          </p>
        </div>
      </Container>
    </section>
  );
}