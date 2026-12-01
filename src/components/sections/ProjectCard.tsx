import Image from "next/image";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import clsx from "clsx";
import type { Project } from "@/data/types";
import { Badge } from "@/components/ui/Badge";
import { GithubIcon } from "@/components/icons";
import { PROJECT_THEME_CLASSES } from "./projectTheme";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const theme = PROJECT_THEME_CLASSES[project.theme];

  return (
    <article
      className={clsx(
        "group relative overflow-hidden rounded-xl border border-border bg-surface transition-colors duration-300",
        theme.hoverBorder
      )}
    >
      <div className="flex min-h-9 flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-border bg-surface-2 px-4 py-2 font-mono text-xs text-muted">
        <span>
          <span aria-hidden="true">{String(index + 1).padStart(2, "0")} · </span>
          ~/projects/<span className={theme.text}>{project.slug}</span>
        </span>
        {(project.context || project.date) && (
          <span>{[project.context, project.date].filter(Boolean).join(" · ")}</span>
        )}
      </div>

      {project.imageSrc && (
        <div className="relative h-56 border-b border-border">
          <Image src={project.imageSrc} alt={`${project.name} screenshot`} fill className="object-cover" />
        </div>
      )}

      <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-[minmax(0,1fr)_240px]">
        <div className="flex flex-col gap-4">
          <div>
            <h3 className={clsx("font-mono text-2xl font-bold tracking-tight", theme.text)}>{project.name}</h3>
            <p className="mt-2 leading-relaxed text-foreground">{project.summary}</p>
          </div>

          <div>
            <p className="font-mono text-sm text-prompt">
              <span className="text-muted">$ </span>git blame --me
            </p>
            <p className="mt-1 text-sm font-medium text-foreground">{project.role}</p>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
              {project.contributions.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true" className="font-mono text-prompt">
                    +
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {project.teamNote && (
            <p className="border-l-2 border-border pl-3 text-sm leading-relaxed text-muted">
              <span className="font-mono text-xs text-warn">team: </span>
              {project.teamNote}
            </p>
          )}

          {project.caseStudy && (
            <details className="group/case rounded-lg border border-border bg-surface-2">
              <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 font-mono text-sm text-foreground [&::-webkit-details-marker]:hidden">
                <ChevronRight
                  size={16}
                  aria-hidden="true"
                  className="text-prompt transition-transform group-open/case:rotate-90"
                />
                cat case-study.md
              </summary>
              <div className="space-y-4 border-t border-border px-4 py-4 text-sm leading-relaxed">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-warn">Problem</h4>
                  <p className="mt-1 text-muted">{project.caseStudy.problem}</p>
                </div>
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-warn">Decisions</h4>
                  <ul className="mt-1 space-y-1.5 text-muted">
                    {project.caseStudy.decisions.map((d) => (
                      <li key={d} className="flex gap-2">
                        <span aria-hidden="true" className="font-mono text-path">
                          →
                        </span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-warn">Outcome</h4>
                  <p className="mt-1 text-muted">{project.caseStudy.outcome}</p>
                </div>
              </div>
            </details>
          )}
        </div>

        <aside className="flex flex-col gap-5 md:border-l md:border-border md:pl-8">
          {project.highlight && (
            <p className="font-mono text-sm text-warn">
              <span className="text-muted">{"// "}</span>
              {project.highlight}
            </p>
          )}
          <div>
            <h4 className="mb-2 font-mono text-xs text-muted">stack</h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tag) => (
                <Badge key={tag} label={tag} />
              ))}
            </div>
          </div>
          {(project.repoUrl || project.demoUrl) && (
            <div className="flex flex-col gap-2 font-mono text-sm">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-prompt hover:underline"
                >
                  <GithubIcon size={16} aria-hidden="true" />
                  View repository
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-prompt hover:underline"
                >
                  <ArrowUpRight size={16} aria-hidden="true" />
                  Live demo
                </a>
              )}
            </div>
          )}
        </aside>
      </div>
    </article>
  );
}
