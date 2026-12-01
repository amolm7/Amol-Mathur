import { Section } from "@/components/layout/Section";
import { FadeIn } from "@/components/ui/FadeIn";
import { Badge } from "@/components/ui/Badge";
import { moreProjects } from "@/data/projects";

export function MoreProjects() {
  return (
    <Section id="more-projects" command="ls ~/projects/more" title="More projects">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {moreProjects.map((project, i) => (
          <FadeIn key={project.slug} delayMs={i * 60} className="h-full">
            <article className="flex h-full flex-col gap-3 rounded-xl border border-border bg-surface p-6">
              <p className="font-mono text-xs text-muted">
                {[project.context, project.date].filter(Boolean).join(" · ") || " "}
              </p>
              <h3 className="text-lg font-semibold tracking-tight">{project.name}</h3>
              <p className="text-sm leading-relaxed text-foreground">{project.summary}</p>
              <ul className="space-y-1.5 text-sm leading-relaxed text-muted">
                {project.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span aria-hidden="true" className="font-mono text-prompt">
                      +
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              {project.highlight && (
                <p className="font-mono text-xs text-warn">
                  <span className="text-muted">{"// "}</span>
                  {project.highlight}
                </p>
              )}
              <div className="mt-auto flex flex-wrap gap-2 pt-2">
                {project.tech.map((tag) => (
                  <Badge key={tag} label={tag} />
                ))}
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
