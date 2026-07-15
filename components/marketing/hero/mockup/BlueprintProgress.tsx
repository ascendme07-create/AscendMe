"use client";

import { motion } from "framer-motion";

interface BlueprintProgressProps {
  label: string;
  percent: number;
}

export default function BlueprintProgress({ label, percent }: BlueprintProgressProps) {
  return (
    <div>
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>{label}</span>
        <span className="font-semibold text-white">{percent}%</span>
      </div>
      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F7D66A]"
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
