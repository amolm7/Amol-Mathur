import clsx from "clsx";
import type { ExperienceEntry } from "@/data/types";

export function ExperienceCard({ entry, isLast = false }: { entry: ExperienceEntry; isLast?: boolean }) {
  return (
    <div className={clsx("relative pl-8", isLast ? "pb-0" : "pb-16")}>
      <span className="absolute left-0 top-1.5 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-accent-500" />
      {!isLast && <div className="absolute left-0 top-4 bottom-0 w-px bg-foreground/10" />}

      <p className="text-xs font-medium uppercase tracking-wide text-foreground/50">
        {entry.startDate} — {entry.endDate}
      </p>
      <h3 className="mt-1 text-lg font-semibold tracking-tight">{entry.role}</h3>
      <p className="text-sm font-medium text-accent-600 dark:text-accent-400">{entry.org}</p>

      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-foreground/70">
        {entry.bullets.map((bullet) => (
          <li key={bullet} className="flex gap-2">
            <span className="text-accent-500">·</span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
