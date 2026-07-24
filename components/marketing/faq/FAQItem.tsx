import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/marketing/faq";

interface FAQItemProps {
  item: FaqItem;
}

export default function FAQItem({ item }: FAQItemProps) {
  return (
    <details className="group rounded-2xl border border-white/10 bg-white/[0.02] px-6 transition-colors hover:bg-white/[0.04]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-base font-semibold text-white">
        <span>{item.question}</span>

        <ChevronDown className="h-5 w-5 flex-shrink-0 text-[#D4AF37] transition-transform duration-300 group-open:rotate-180" />
      </summary>

      <div className="border-t border-white/10 pb-5 pt-4">
        <p className="max-w-3xl text-sm leading-7 text-slate-400">
          {item.answer}
        </p>
      </div>
    </details>
  );
}
