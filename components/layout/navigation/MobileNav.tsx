"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import Logo from "@/components/ui/logo";
import NavLinks from "./NavLinks";
import CTAButton from "./CTAButton";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden flex h-full flex-1 items-center justify-between">
      {/* Logo */}
      <Logo size={32} showText={true} />

      {/* Trigger */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Open navigation menu"
          >
            <Menu className="h-6 w-6 text-white" />
          </Button>
        </SheetTrigger>

        {/* Content */}
        <SheetContent side="right" className="w-full sm:w-[400px]">
          <SheetHeader className="mb-10">
            <SheetTitle className="flex items-center gap-3">
              <Logo size={32} showText={true} />
            </SheetTitle>
          </SheetHeader>

          <nav className="flex flex-col gap-6 mb-10">
            <NavLinks
              mobile
              onItemClick={() => setOpen(false)}
            />
          </nav>

          <div className="mt-auto">
            <CTAButton
              onClick={() => setOpen(false)}
              className="w-full"
            />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}