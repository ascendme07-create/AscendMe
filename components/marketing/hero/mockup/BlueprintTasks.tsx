import { Flame } from "lucide-react";

export default function BlueprintTasks() {
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-white/10 bg-white/5 p-4">
        <p className="text-[10px] uppercase tracking-widest text-slate-500">
          Today&apos;s Focus
        </p>
        <p className="mt-2 text-sm text-white">
          Build your emergency fund
        </p>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Flame className="h-4 w-4 text-[#F26A8D]" />
          <span className="text-sm text-white">18 Day Streak</span>
        </div>
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
          Level 3
        </span>
      </div>
    </div>
  );
}
