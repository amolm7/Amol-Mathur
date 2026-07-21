import { ReactNode } from "react";
import clsx from "clsx";

interface SectionProps {
  id: string;
  title?: string;
  className?: string;
  children: ReactNode;
}

export function Section({ id, title, className, children }: SectionProps) {
  return (
    <section id={id} className={clsx("mx-auto max-w-5xl px-6 py-20 sm:py-28", className)}>
      {title && (
        <h2 className="mb-10 text-2xl font-semibold tracking-tight sm:text-3xl">
          {title}
          <span className="mt-2 block h-1 w-10 rounded-full bg-accent-500" />
        </h2>
      )}
      {children}
    </section>
  );
}
