"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import BlueprintHeader from "./BlueprintHeader";
import BlueprintProgress from "./BlueprintProgress";
import BlueprintStats from "./BlueprintStats";
import BlueprintTasks from "./BlueprintTasks";

export default function Blueprint() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 200 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], ["8deg", "-8deg"]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], ["-8deg", "8deg"]);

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
      <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-[#D4AF37]/20 via-transparent to-[#F26A8D]/20 blur-3xl opacity-50" />

      <div className="relative flex h-full flex-col justify-between rounded-[28px] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-black p-8 shadow-[0_40px_80px_rgba(0,0,0,0.45)] overflow-hidden">

        <div className="space-y-8">
          <BlueprintHeader />

          <div>
            <h2 className="text-4xl font-bold text-white">ASCEND</h2>
            <p className="mt-1 text-xs uppercase tracking-widest text-slate-500">
              90 Day Transformation
            </p>
          </div>

          <BlueprintProgress label="Week 1 Progress" percent={70} />

          <BlueprintStats />
        </div>

        <BlueprintTasks />

      </div>
    </motion.div>
  );
}
