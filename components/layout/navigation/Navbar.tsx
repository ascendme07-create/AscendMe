"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import Container from "@/components/ui/primitives/Container";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out",
        scrolled ? [
          "bg-black/40",
          "backdrop-blur-2xl",
          "border-b border-white/[0.08]",
          "shadow-sm shadow-black/5",
        ] : [
          "bg-transparent",
          "border-b border-transparent",
        ]
      )}
    >
      <Container>
        <div className="h-[72px] flex items-center justify-between">
          <DesktopNav />
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}