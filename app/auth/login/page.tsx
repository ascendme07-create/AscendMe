import Link from "next/link";
import Container from "@/components/ui/primitives/Container";

export default function LoginPage() {
  return (
    <section className="relative min-h-screen bg-[#08111f] text-white">
      <Container>
        <div className="mx-auto max-w-md py-32">
          <h1 className="text-4xl font-bold">Sign In</h1>
          <p className="mt-4 text-slate-400">
            Access your AscendMe dashboard and continue your journey.
          </p>
          
          <form className="mt-8 space-y-4">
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
              Continue
            </button>
          </form>
          
          <p className="mt-6 text-center text-sm text-slate-500">
            New here? <Link href="/auth/signup" className="text-[#D4AF37] hover:underline">Create an account</Link>
          </p>
        </div>
      </Container>
    </section>
  );
}