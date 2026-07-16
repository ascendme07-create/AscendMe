import { Wallet, HeartPulse, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const icons: Record<string, LucideIcon> = {
  wealth: Wallet,
  health: HeartPulse,
  relationships: Users,
};

interface PillarIconProps {
  id: string;
  color: string;
}

export default function PillarIcon({ id, color }: PillarIconProps) {
  const Icon = icons[id] ?? Wallet;

  return (
    <div
      className="flex h-12 w-12 items-center justify-center rounded-xl"
      style={{ backgroundColor: `${color}1A`, color }}
    >
      <Icon className="h-6 w-6" strokeWidth={2} />
    </div>
  );
}
