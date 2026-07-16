import type { LucideIcon } from "lucide-react";

export interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export type IconMap = Record<string, LucideIcon>;
