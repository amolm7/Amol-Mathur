import { Section } from "@/components/layout/Section";
import { FadeIn } from "@/components/ui/FadeIn";
import { TerminalWindow } from "@/components/ui/TerminalWindow";
import { education } from "@/data/education";

export function Education() {
  return (
    <Section id="education" command="cat education.txt" title="Education">
      <FadeIn>
        <TerminalWindow title="~/education.txt" bodyClassName="grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="text-xl font-semibold tracking-tight">{education.school}</h3>
            <p className="mt-1 text-muted">{education.degree}</p>
            <p className="mt-3 font-mono text-sm text-warn">Expected graduation: {education.gradDate}</p>
          </div>
          <div>
            <h4 className="mb-3 font-mono text-sm text-path">relevant_coursework:</h4>
            <ul className="grid gap-x-6 gap-y-1.5 font-mono text-sm text-muted sm:grid-cols-2">
              {education.coursework.map((course) => (
                <li key={course}>
                  <span aria-hidden="true" className="text-prompt">
                    -{" "}
                  </span>
                  {course}
                </li>
              ))}
            </ul>
          </div>
        </TerminalWindow>
      </FadeIn>
    </Section>
  );
}
