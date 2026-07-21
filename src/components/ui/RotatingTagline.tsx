"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface RotatingTaglineProps {
  lines: string[];
  intervalMs?: number;
  className?: string;
}

export function RotatingTagline({ lines, intervalMs = 2600, className }: RotatingTaglineProps) {
  const [index, setIndex] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || lines.length <= 1) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % lines.length), intervalMs);
    return () => clearInterval(id);
  }, [lines.length, intervalMs, prefersReducedMotion]);

  return (
    <p className={clsx("min-h-14 sm:min-h-8", className)} aria-live="polite">
      <span key={index} className={clsx("inline-block", !prefersReducedMotion && "tagline-enter")}>
        {lines[index]}
      </span>
    </p>
  );
}
