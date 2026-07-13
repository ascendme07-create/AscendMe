"use client";

import { motion } from "framer-motion";

interface LogoIconProps {
  size?: number;
}

export default function LogoIcon({
  size = 48,
}: LogoIconProps) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="AscendMe Logo"
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{
        scale: 1.05,
      }}
      transition={{
        duration: 0.45,
      }}
      className="drop-shadow-[0_0_24px_rgba(212,175,55,.18)]"
    >
      <defs>

        <linearGradient
          id="aGradient"
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >
          <stop
            offset="0%"
            stopColor="#ffffff"
          />

          <stop
            offset="100%"
            stopColor="#E8EEF8"
          />
        </linearGradient>

      </defs>

      {/* Left Leg */}

      <motion.path
        d="M26 104
           L54 18
           Q56 12 60 12
           Q64 12 66 18
           L74 42
           L66 42
           L60 24
           L34 104
           Z"
        fill="url(#aGradient)"
      />

      {/* Right Leg */}

      <motion.path
        d="M60 24
           L86 104
           L94 104
           L66 18
           Q64 12 60 12"
        fill="url(#aGradient)"
      />

      {/* Cross Bar */}

      <rect
        x="47"
        y="57"
        width="26"
        height="7"
        rx="4"
        fill="url(#aGradient)"
      />

      {/* Wealth */}

      <motion.rect
        x="43"
        y="66"
        width="6"
        height="20"
        rx="3"
        fill="#D4AF37"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        style={{ originY: 1 }}
        transition={{
          delay: .2,
        }}
      />

      {/* Health */}

      <motion.rect
        x="57"
        y="50"
        width="6"
        height="36"
        rx="3"
        fill="#2ECC71"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        style={{ originY: 1 }}
        transition={{
          delay: .35,
        }}
      />

      {/* Relationships */}

      <motion.rect
        x="71"
        y="60"
        width="6"
        height="26"
        rx="3"
        fill="#F26A8D"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        style={{ originY: 1 }}
        transition={{
          delay: .5,
        }}
      />

    </motion.svg>
  );
}