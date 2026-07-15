export default function BlueprintCover() {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-black">

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,.12),transparent_45%)]" />

      <div className="absolute left-8 top-8">
        <span className="rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#D4AF37]">
          Ascend Blueprint
        </span>
      </div>

      <div className="absolute left-8 top-28">

        <h2 className="text-4xl font-bold leading-tight text-white">
          ASCEND
        </h2>

        <p className="mt-3 max-w-[180px] text-sm leading-6 text-slate-400">
          Wealth
          <br />
          Health & Wellness
          <br />
          Relationships
        </p>

      </div>

      <div className="absolute bottom-8 left-8 right-8 flex justify-between text-xs uppercase tracking-[0.25em] text-slate-500">
        <span>90 Days</span>
        <span>Edition 1</span>
      </div>

    </div>
  );
}