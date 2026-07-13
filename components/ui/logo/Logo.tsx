import LogoIcon from "./LogoIcon";
import Wordmark from "./Wordmark";

interface LogoProps {
  size?: number;
  showText?: boolean;
}

export default function Logo({
  size = 52,
  showText = true,
}: LogoProps) {
  return (
    <div className="inline-flex items-center gap-4">

      <LogoIcon size={size} />

      {showText && (
        <Wordmark />
      )}

    </div>
  );
}