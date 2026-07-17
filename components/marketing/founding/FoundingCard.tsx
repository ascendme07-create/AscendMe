import { Check } from "lucide-react";

interface FoundingCardProps {
  title: string;
  description: string;
}

export default function FoundingCard({ title, description }: FoundingCardProps) {
  return (
    <div className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10">
        <Check className="h-4 w-4 text-[#D4AF37]" strokeWidth={3} />
      </div>
      <div>
        <h3 className="text-base font-semibold text-white">{title}</h3>
        <p className="mt-1 text-sm leading-6 text-slate-400">{description}</p>
      </div>
    </div>
  );
}
