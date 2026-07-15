import { Check } from "lucide-react";

interface PillarStat {
  label: string;
  done: boolean;
}

const pillars: PillarStat[] = [
  { label: "Wealth", done: true },
  { label: "Health & Wellness", done: true },
  { label: "Relationships", done: false },
];

export default function BlueprintStats() {
  return (
    <div className="space-y-3">
      {pillars.map((pillar) => (
        <div key={pillar.label} className="flex items-center gap-3">
          <div
            className={`flex h-5 w-5 items-center justify-center rounded-full border ${
              pillar.done
                ? "border-[#2ECC71] bg-[#2ECC71]/20"
                : "border-white/20 bg-white/5"
            }`}
          >
            {pillar.done && <Check className="h-3 w-3 text-[#2ECC71]" strokeWidth={3} />}
          </div>
          <span className={`text-sm ${pillar.done ? "text-white" : "text-slate-500"}`}>
            {pillar.label}
          </span>
        </div>
      ))}
    </div>
  );
}
