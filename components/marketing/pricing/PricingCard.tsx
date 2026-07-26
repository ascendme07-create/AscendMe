"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import ProductHighlights from "./ProductHighlights";
import type { Product } from "@/data/products/products";

interface PricingCardProps {
  product: Product;
}

export default function PricingCard({ product }: PricingCardProps) {
  const buttonLabel = product.featured
    ? "Join Ascend Membership"
    : "Explore Blueprint";
  const href = `/checkout/${product.id}`;

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={`relative h-full overflow-hidden rounded-[28px] border p-8 ${
        product.featured
          ? "border-[#D4AF37]/50 bg-gradient-to-br from-[#161f32] via-[#0d1422] to-[#080d16] shadow-[0_20px_70px_rgba(212,175,55,0.12)]"
          : "border-white/10 bg-white/[0.03]"
      }`}
    >
      {product.featured && (
        <div className="absolute right-6 top-6 rounded-full bg-[#D4AF37] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-black">
          Best Value
        </div>
      )}

      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
        {product.type}
      </p>

      <h3 className="mt-3 max-w-[75%] text-3xl font-bold text-white">
        {product.title}
      </h3>

      <p className="mt-4 min-h-12 text-sm leading-6 text-slate-400">
        {product.description}
      </p>

      <div className="mt-8 flex items-end gap-2">
        <span className="text-5xl font-bold tracking-tight text-white">
          ${product.price}
        </span>
        <span className="mb-2 text-sm text-slate-500">
          {product.currency}
        </span>
      </div>

      <ProductHighlights highlights={product.highlights} />

      <Link
        href={href}
        className={`mt-8 flex w-full items-center justify-center gap-2 rounded-full px-5 py-4 text-sm font-semibold transition-all duration-300 ${
          product.featured
            ? "bg-gradient-to-r from-[#D4AF37] to-[#F7D66A] text-black hover:scale-[1.02] hover:shadow-[0_10px_35px_rgba(212,175,55,0.25)]"
            : "border border-white/10 bg-white/5 text-white hover:bg-white/10"
        }`}
      >
        {buttonLabel}
        <ArrowRight className="h-4 w-4" />
      </Link>
    </motion.article>
  );
}
