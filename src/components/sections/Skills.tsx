import { Section } from "@/components/layout/Section";
import { FadeIn } from "@/components/ui/FadeIn";
import { Badge } from "@/components/ui/Badge";
import { skills } from "@/data/skills";

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        {skills.map((group, i) => (
          <FadeIn key={group.category} delayMs={i * 80}>
            <h3 className="mb-3 text-sm font-medium uppercase tracking-wide text-foreground/50">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <Badge key={item} label={item} />
              ))}
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
