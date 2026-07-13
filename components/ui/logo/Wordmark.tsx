interface WordmarkProps {
  size?: "sm" | "md" | "lg";
}

const sizes = {
  sm: "text-xl",
  md: "text-3xl",
  lg: "text-5xl",
};

export default function Wordmark({
  size = "md",
}: WordmarkProps) {
  return (
    <div className="leading-none">

      <h1
        className={`font-[var(--font-heading)] ${sizes[size]} font-bold tracking-[-0.04em]`}
      >
        <span className="text-white">
          Ascend
        </span>

        <span className="bg-gradient-to-r from-[#D4AF37] via-[#F7D66A] to-[#D4AF37] bg-clip-text text-transparent">
          Me
        </span>

      </h1>

      <p className="mt-1 text-[10px] uppercase tracking-[0.35em] text-slate-400">
        Rise Every Day
      </p>

    </div>
  );
}