import {
  Layers,
  Target,
  TrendingUp,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import type { IconMap, Feature } from "./types";

const icons: IconMap = {
  Layers,
  Target,
  TrendingUp,
  RefreshCw,
  ShieldCheck,
  Smartphone,
};

interface FeatureCardProps {
  feature: Feature;
}

export default function FeatureCard({ feature }: FeatureCardProps) {
  const Icon = icons[feature.icon] ?? Sparkles;

  return (
    <div className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors duration-300 hover:bg-white/[0.05]">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D4AF37]/10 text-[#D4AF37] transition-transform duration-300 group-hover:scale-110">
        <Icon className="h-5 w-5" strokeWidth={2} />
      </div>

      <h3 className="mt-5 text-lg font-semibold text-white">
        {feature.title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-slate-400">
        {feature.description}
      </p>
    </div>
  );
}
