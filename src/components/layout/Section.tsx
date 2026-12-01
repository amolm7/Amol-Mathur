import { ReactNode } from "react";
import clsx from "clsx";
import { Prompt } from "@/components/ui/Prompt";

interface SectionProps {
  id: string;
  /** Shell command used as the section heading, e.g. "ls ~/projects". */
  command?: string;
  /** Plain-English label shown as a comment after the command. */
  title?: string;
  className?: string;
  children: ReactNode;
}

export function Section({ id, command, title, className, children }: SectionProps) {
  return (
    <section id={id} className={clsx("mx-auto max-w-5xl scroll-mt-16 px-6 py-16 sm:py-24", className)}>
      {command && (
        <h2 className="mb-8 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-normal">
          {title && <span className="sr-only">{title}</span>}
          <span aria-hidden="true" className="contents">
            <Prompt as="span" command={command} className="text-base sm:text-lg" />
            {title && <span className="font-mono text-sm text-muted"># {title}</span>}
          </span>
        </h2>
      )}
      {children}
    </section>
  );
}
