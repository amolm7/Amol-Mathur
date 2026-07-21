import { Section } from "@/components/layout/Section";
import { FadeIn } from "@/components/ui/FadeIn";
import { projects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {projects.map((project, i) => (
          <FadeIn key={project.slug} delayMs={i * 80}>
            <ProjectCard project={project} index={i} />
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
