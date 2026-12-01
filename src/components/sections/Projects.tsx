import { Section } from "@/components/layout/Section";
import { FadeIn } from "@/components/ui/FadeIn";
import { projects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  return (
    <Section id="projects" command="ls ~/projects --featured" title="Featured projects">
      <div className="flex flex-col gap-8">
        {projects.map((project, i) => (
          <FadeIn key={project.slug} delayMs={i * 80}>
            <ProjectCard project={project} index={i} />
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
