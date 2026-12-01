import clsx from "clsx";
import type { ExperienceEntry } from "@/data/types";

/** One entry styled like `git log --graph` output. */
export function ExperienceCard({ entry, isLast = false }: { entry: ExperienceEntry; isLast?: boolean }) {
  const isCurrent = entry.endDate.toLowerCase() === "present";
  const meta = [entry.kind, entry.location].filter(Boolean).join(" · ");

  return (
    <div className={clsx("relative pl-8 font-mono", isLast ? "pb-0" : "pb-12")}>
      <span
        aria-hidden="true"
        className="absolute left-0 top-1.5 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-warn bg-background"
      />
      {!isLast && <div aria-hidden="true" className="absolute left-0 top-5 bottom-0 w-px bg-border" />}

      <p className="text-sm">
        <span className="text-warn">
          {entry.startDate} → {entry.endDate}
        </span>
        {isCurrent && (
          <span className="ml-2 text-path">
            (<span className="text-prompt">HEAD</span> → main)
          </span>
        )}
      </p>
      <h3 className="mt-1 font-sans text-lg font-semibold tracking-tight text-foreground">{entry.role}</h3>
      <p className="text-sm text-keyword">
        @ {entry.org}
        {meta && <span className="text-muted"> · {meta}</span>}
      </p>

      <ul className="mt-3 space-y-2 font-sans text-sm leading-relaxed text-muted">
        {entry.bullets.map((bullet) => (
          <li key={bullet} className="flex gap-2">
            <span aria-hidden="true" className="font-mono text-prompt">
              +
            </span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      {entry.takeaway && (
        <p className="mt-4 text-sm leading-relaxed text-foreground">
          <span className="text-muted">{"// takeaway: "}</span>
          <span className="font-sans">{entry.takeaway}</span>
        </p>
      )}
    </div>
  );
}
