import clsx from "clsx";

interface PromptProps {
  command: string;
  /** Working directory shown in the prompt, e.g. "~" or "~/projects". */
  cwd?: string;
  className?: string;
  as?: "div" | "span";
}

/** Renders a shell prompt line: `amol@portfolio:~$ <command>` */
export function Prompt({ command, cwd = "~", className, as: Tag = "div" }: PromptProps) {
  return (
    <Tag className={clsx("font-mono text-sm sm:text-base", className)}>
      <span aria-hidden="true">
        <span className="text-prompt">amol@portfolio</span>
        <span className="text-muted">:</span>
        <span className="text-path">{cwd}</span>
        <span className="text-muted">$ </span>
      </span>
      <span className="text-foreground">{command}</span>
    </Tag>
  );
}
