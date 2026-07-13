"use client";

import { motion } from "framer-motion";

export default function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden"
    >
      <motion.div
        className="absolute left-[-10%] top-[-10%] h-[520px] w-[520px] rounded-full bg-[#D4AF37]/10 blur-[120px]"
        animate={{
          x: [0, 60, -20, 0],
          y: [0, -40, 20, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute right-[-10%] top-[20%] h-[480px] w-[480px] rounded-full bg-[#2ECC71]/10 blur-[120px]"
        animate={{
          x: [0, -60, 40, 0],
          y: [0, 40, -30, 0],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute bottom-[-10%] left-1/3 h-[420px] w-[420px] rounded-full bg-[#F26A8D]/10 blur-[120px]"
        animate={{
          y: [0, -30, 20, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#08111f_75%)]" />
    </div>
  );
}