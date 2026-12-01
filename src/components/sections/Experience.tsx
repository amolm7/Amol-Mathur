import { Section } from "@/components/layout/Section";
import { FadeIn } from "@/components/ui/FadeIn";
import { experience } from "@/data/experience";
import { ExperienceCard } from "./ExperienceCard";

export function Experience() {
  return (
    <Section id="experience" command="git log --career" title="Experience">
      <div className="max-w-3xl">
        {experience.map((entry, i) => (
          <FadeIn key={entry.org} delayMs={i * 80}>
            <ExperienceCard entry={entry} isLast={i === experience.length - 1} />
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
