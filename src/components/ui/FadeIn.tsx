"use client";

import { ReactNode } from "react";
import clsx from "clsx";
import { useInView } from "@/hooks/useInView";

interface FadeInProps {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}

export function FadeIn({ children, delayMs = 0, className }: FadeInProps) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={clsx(
        "transition-all duration-700 ease-out",
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
        className
      )}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
}
