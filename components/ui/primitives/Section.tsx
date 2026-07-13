import { ReactNode } from "react";
import clsx from "clsx";

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
}

export default function Section({
  id,
  children,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      className={clsx(
        "relative py-24 md:py-32",
        className
      )}
    >
      {children}
    </section>
  );
}