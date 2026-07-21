import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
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
        "group relative flex flex-col overflow-hidden rounded-2xl border border-foreground/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/40",
        theme.hoverBorder,
        index % 2 === 0 ? "hover:rotate-[0.5deg]" : "hover:-rotate-[0.5deg]"
      )}
    >
      <div className={clsx("relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br", theme.gradient)}>
        {project.imageSrc ? (
          <Image
            src={project.imageSrc}
            alt={`${project.name} screenshot`}
            fill
            unoptimized={project.imageSrc.endsWith(".gif")}
            className="object-cover"
          />
        ) : (
          <>
            <span
              aria-hidden="true"
              className={clsx("absolute -top-3 -right-1 select-none text-7xl font-bold leading-none", theme.index)}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="text-4xl transition-transform duration-300 group-hover:scale-110" role="img" aria-label="">
              {project.emoji}
            </span>
          </>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold tracking-tight">{project.name}</h3>
          <div className="flex shrink-0 gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} on GitHub`}
                className="text-foreground/50 transition-colors hover:text-accent-500"
              >
                <GithubIcon size={18} />
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} live demo`}
                className="text-foreground/50 transition-colors hover:text-accent-500"
              >
                <ArrowUpRight size={18} />
              </a>
            )}
          </div>
        </div>

        <p className="text-sm leading-relaxed text-foreground/70">{project.description}</p>

        {project.highlight && <p className={clsx("text-xs font-medium", theme.highlight)}>{project.highlight}</p>}

        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          {project.tech.map((tag) => (
            <Badge key={tag} label={tag} />
          ))}
        </div>
      </div>
    </article>
  );
}
