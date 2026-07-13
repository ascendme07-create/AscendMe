"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import clsx from "clsx";

interface CTAButtonProps {
  href?: string;
  onClick?: () => void;
  className?: string;
}

export default function CTAButton({
  href = "#pricing",
  onClick,
  className,
}: CTAButtonProps) {
  const buttonContent = (
    <>
      Get Started{" "}
      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
    </>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
      className={className}
    >
      <Link href={href} onClick={onClick}>
        <Button
          size="sm"
          className={clsx(
            "group rounded-full px-6",
            "bg-gradient-to-r from-[#D4AF37] via-[#F7D66A] to-[#D4AF37]",
            "text-black font-semibold hover:shadow-[0_0_24px_rgba(212,175,55,.35)]",
            "transition-all duration-300 hover:scale-105"
          )}
        >
          {buttonContent}
        </Button>
      </Link>
    </motion.div>
  );
}