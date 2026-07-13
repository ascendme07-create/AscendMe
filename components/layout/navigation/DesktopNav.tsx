"use client";

import Logo from "@/components/ui/logo";
import NavLinks from "./NavLinks";
import CTAButton from "./CTAButton";

export default function DesktopNav() {
  return (
    <div className="hidden lg:flex h-full flex-1 items-center justify-between">
      {/* Left: Logo */}
      <div className="flex-shrink-0">
        <Logo size={36} showText={true} />
      </div>

      {/* Center: Links */}
      <div className="flex items-center">
        <NavLinks />
      </div>

      {/* Right: CTA */}
      <div className="flex-shrink-0">
        <CTAButton />
      </div>
    </div>
  );
}