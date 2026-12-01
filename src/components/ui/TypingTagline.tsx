"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface TypingTaglineProps {
  lines: string[];
  className?: string;
  typeMs?: number;
  deleteMs?: number;
  holdMs?: number;
}

/** Types each line out, holds it, deletes it, then moves to the next — like a shell. */
export function TypingTagline({ lines, className, typeMs = 45, deleteMs = 22, holdMs = 2200 }: TypingTaglineProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [lineIndex, setLineIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const current = lines[lineIndex] ?? "";

  useEffect(() => {
    if (prefersReducedMotion) return;

    let delay = deleting ? deleteMs : typeMs;
    if (!deleting && length === current.length) delay = holdMs;

    const id = setTimeout(() => {
      if (!deleting && length < current.length) {
        setLength(length + 1);
      } else if (!deleting) {
        setDeleting(true);
      } else if (length > 0) {
        setLength(length - 1);
      } else {
        setDeleting(false);
        setLineIndex((i) => (i + 1) % lines.length);
      }
    }, delay);
    return () => clearTimeout(id);
  }, [prefersReducedMotion, deleting, length, current.length, lines.length, typeMs, deleteMs, holdMs]);

  const text = prefersReducedMotion ? lines[0] : current.slice(0, length);

  return (
    <p className={clsx("min-h-[3.5em] sm:min-h-[1.75em]", className)}>
      <span className="sr-only">{lines[0]}</span>
      <span aria-hidden="true">
        <span className="text-muted">&gt; </span>
        {text}
        <span className="caret" />
      </span>
    </p>
  );
}
