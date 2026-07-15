"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function Blueprint() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 200 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], ["-12deg", "12deg"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set((e.clientX - centerX) / rect.width);
    mouseY.set((e.clientY - centerY) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: "1000px",
      }}
      className="relative h-[560px] w-[360px] cursor-pointer"
    >
      {/* Ambient Glow */}
      <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-[#D4AF37]/20 via-transparent to-[#F26A8D]/20 blur-3xl opacity-50" />

      {/* Book Container */}
      <div className="relative h-full rounded-[28px] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-black shadow-[0_40px_80px_rgba(0,0,0,0.45)] overflow-hidden">
        
        {/* Cover Content */}
        <div className="absolute inset-0 p-8 flex flex-col justify-between">
          <div>
            <span className="rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#D4AF37]">
              ASCEND BLUEPRINT
            </span>
            <h2 className="mt-8 text-4xl font-bold text-white">ASCEND</h2>
            <p className="mt-2 text-sm text-slate-400">
              Wealth<br />
              Health & Wellness<br />
              Relationships
            </p>
          </div>
          <div className="text-xs uppercase tracking-widest text-slate-500">
            90 DAYS • EDITION 1
          </div>
        </div>

        {/* Page Edges Detail */}
        <div className="absolute right-[-8px] top-4 h-[94%] w-2 rounded-r-xl bg-slate-300/20" />
        <div className="absolute right-[-14px] top-8 h-[88%] w-2 rounded-r-xl bg-white/10" />
        <div className="absolute right-[-20px] top-12 h-[82%] w-2 rounded-r-xl bg-white/5" />
      </div>
    </motion.div>
  );
}