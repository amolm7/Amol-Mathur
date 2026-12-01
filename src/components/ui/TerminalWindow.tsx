import { ReactNode } from "react";
import clsx from "clsx";

interface TerminalWindowProps {
  title: string;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}

/** A macOS-style terminal frame: traffic lights + title bar around arbitrary content. */
export function TerminalWindow({ title, children, className, bodyClassName }: TerminalWindowProps) {
  return (
    <div
      className={clsx(
        "overflow-hidden rounded-xl border border-border bg-surface shadow-2xl shadow-black/10 dark:shadow-black/60",
        className
      )}
    >
      <div className="flex h-10 items-center gap-2 border-b border-border bg-surface-2 px-4">
        <span aria-hidden="true" className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span aria-hidden="true" className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span aria-hidden="true" className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="min-w-0 flex-1 truncate text-center font-mono text-xs text-muted">{title}</span>
      </div>
      <div className={clsx("p-5 sm:p-7", bodyClassName)}>{children}</div>
    </div>
  );
}
