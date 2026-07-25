export default function DashboardPage() {
  return (
    <section>
      <h2 className="text-4xl font-bold">Welcome back.</h2>
      <p className="mt-4 text-lg text-slate-400">
        Your 90-day transformation starts here. Select a Blueprint to begin.
      </p>
      
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <a href="#" className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition hover:bg-white/[0.06]">
          <h3 className="text-xl font-semibold">Wealth Blueprint</h3>
          <p className="mt-2 text-sm text-slate-400">Build financial confidence.</p>
        </a>
        <a href="#" className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition hover:bg-white/[0.06]">
          <h3 className="text-xl font-semibold">Health Blueprint</h3>
          <p className="mt-2 text-sm text-slate-400">Strengthen body and mind.</p>
        </a>
        <a href="#" className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition hover:bg-white/[0.06]">
          <h3 className="text-xl font-semibold">Relationships Blueprint</h3>
          <p className="mt-2 text-sm text-slate-400">Build stronger connections.</p>
        </a>
      </div>
    </section>
  );
}