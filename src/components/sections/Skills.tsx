import { Section } from "@/components/layout/Section";
import { FadeIn } from "@/components/ui/FadeIn";
import { TerminalWindow } from "@/components/ui/TerminalWindow";
import { skills } from "@/data/skills";

/** Skills rendered as syntax-highlighted JSON. */
export function Skills() {
  return (
    <Section id="skills" command="cat skills.json" title="Skills">
      <FadeIn>
        <TerminalWindow title="~/skills.json" bodyClassName="overflow-x-auto font-mono text-sm leading-7 sm:text-base">
          <div className="text-muted">{"{"}</div>
          <dl className="pl-5 sm:pl-8">
            {skills.map((group, i) => (
              <div key={group.category} className="flex flex-wrap gap-x-2">
                <dt className="text-path">
                  &quot;{group.category}&quot;<span className="text-muted">:</span>
                </dt>
                <dd className="flex flex-wrap">
                  <span className="text-muted">[</span>
                  {group.items.map((item, j) => (
                    <span key={item}>
                      <span className="text-string">&quot;{item}&quot;</span>
                      {j < group.items.length - 1 && <span className="mr-2 text-muted">,</span>}
                    </span>
                  ))}
                  <span className="text-muted">]{i < skills.length - 1 ? "," : ""}</span>
                </dd>
              </div>
            ))}
          </dl>
          <div className="text-muted">{"}"}</div>
        </TerminalWindow>
      </FadeIn>
    </Section>
  );
}
