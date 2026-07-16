"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import PillarIcon from "./PillarIcon";
import type { Pillar } from "./types";

interface PillarCardProps {
  pillar: Pillar;
}

export default function PillarCard({ pillar }: PillarCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="group relative overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm"
    >
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
        style={{ backgroundColor: pillar.color }}
      />

      <div className="relative">
        <PillarIcon id={pillar.id} color={pillar.color} />

        <h3 className="mt-6 text-2xl font-bold text-white">
          {pillar.title}
        </h3>

        <p
          className="mt-1 text-sm font-medium uppercase tracking-wide"
          style={{ color: pillar.color }}
        >
          {pillar.subtitle}
        </p>

        <p className="mt-4 text-sm leading-6 text-slate-400">
          {pillar.description}
        </p>

        <ul className="mt-6 space-y-3">
          {pillar.features.map((feature) => (
            <li
              key={feature}
              className="flex items-center gap-2 text-sm text-slate-300"
            >
              <Check
                className="h-4 w-4 flex-shrink-0"
                style={{ color: pillar.color }}
                strokeWidth={3}
              />
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
