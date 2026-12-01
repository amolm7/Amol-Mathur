import { Section } from "@/components/layout/Section";
import { FadeIn } from "@/components/ui/FadeIn";
import { leadership } from "@/data/leadership";

export function Leadership() {
  return (
    <Section id="leadership" command="cat leadership.md" title="Leadership">
      <div className="flex flex-col gap-6">
        {leadership.map((entry) => (
          <FadeIn key={entry.title}>
            <article className="grid gap-6 rounded-xl border border-border bg-surface p-6 sm:p-8 md:grid-cols-[minmax(0,1fr)_260px]">
              <div>
                <h3 className="font-mono text-xl font-bold text-keyword">{entry.title}</h3>
                <p className="mt-3 leading-relaxed text-foreground">{entry.story}</p>
              </div>
              <ul className="space-y-2 font-mono text-sm text-muted md:border-l md:border-border md:pl-6">
                {entry.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span aria-hidden="true" className="text-prompt">
                      ✓
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
