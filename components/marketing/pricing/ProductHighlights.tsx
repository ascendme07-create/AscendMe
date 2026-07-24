import { Check } from "lucide-react";

interface ProductHighlightsProps {
  highlights: string[];
}

export default function ProductHighlights({
  highlights,
}: ProductHighlightsProps) {
  return (
    <ul className="mt-7 space-y-3">
      {highlights.map((item) => (
        <li
          key={item}
          className="flex items-center gap-3 text-sm text-slate-300"
        >
          <Check
            className="h-4 w-4 flex-shrink-0 text-[#D4AF37]"
            strokeWidth={3}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
