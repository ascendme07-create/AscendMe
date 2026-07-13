"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { navigation } from "@/config/navigation";

interface NavLinksProps {
  mobile?: boolean;
  onItemClick?: () => void;
}

export default function NavLinks({
  mobile = false,
  onItemClick,
}: NavLinksProps) {
  const pathname = usePathname();

  const linkClasses = (href: string) =>
    cn(
      "text-sm font-medium transition-colors duration-200",
      "text-slate-300 hover:text-white",
      pathname === href && "text-white"
    );

  return (
    <nav className="flex items-center gap-8">
      {navigation.map((item) => (
        <Link
          key={item.title}
          href={item.href}
          onClick={onItemClick}
          className={cn(
            linkClasses(item.href),
            mobile && "text-lg py-2"
          )}
        >
          {item.title}
        </Link>
      ))}
    </nav>
  );
}