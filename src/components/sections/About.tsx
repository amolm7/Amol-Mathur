import { Section } from "@/components/layout/Section";
import { FadeIn } from "@/components/ui/FadeIn";
import { profile } from "@/data/profile";

export function About() {
  return (
    <Section id="about" command="cat about.md" title="About" className="sm:py-16">
      <FadeIn className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
        <p className="text-lg leading-relaxed text-foreground">{profile.intro}</p>
        <div>
          <h3 className="mb-3 font-mono text-sm text-path">## What I’m interested in</h3>
          <ul className="space-y-2 text-sm leading-relaxed text-muted">
            {profile.interests.map((interest) => (
              <li key={interest} className="flex gap-2">
                <span aria-hidden="true" className="font-mono text-prompt">
                  -
                </span>
                <span>{interest}</span>
              </li>
            ))}
          </ul>
        </div>
      </FadeIn>
    </Section>
  );
}
