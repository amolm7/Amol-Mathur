import { profile } from "@/data/profile";
import { moreProjects, projects } from "@/data/projects";
import { Avatar } from "@/components/ui/Avatar";
import { FadeIn } from "@/components/ui/FadeIn";
import { Prompt } from "@/components/ui/Prompt";
import { TerminalWindow } from "@/components/ui/TerminalWindow";
import { TypingTagline } from "@/components/ui/TypingTagline";

const links = [
  { href: profile.githubUrl, label: "github", external: true },
  { href: profile.linkedinUrl, label: "linkedin", external: true },
  { href: `mailto:${profile.email}`, label: "email", external: false },
  { href: profile.resumeUrl, label: "resume.pdf", external: true },
];

export function Hero() {
  return (
    <section className="mx-auto grid max-w-5xl gap-6 px-6 pt-12 pb-8 sm:pt-20 md:grid-cols-[minmax(0,1fr)_220px] md:items-start">
      <FadeIn>
        <TerminalWindow title="amol@portfolio: ~ — zsh" bodyClassName="flex flex-col gap-2 font-mono">
          <Prompt command="whoami" />
          <h1 className="mt-1 text-4xl font-bold tracking-tight text-foreground sm:text-6xl">{profile.name}</h1>
          <p className="text-sm text-muted sm:text-base">
            {profile.degree} · {profile.school} · {profile.gradDate}
          </p>

          <Prompt command="cat tagline.txt" className="mt-5" />
          <TypingTagline lines={profile.taglines} className="text-base text-foreground sm:text-xl" />

          <Prompt command={`ls ~/projects | wc -l`} className="mt-3" />
          <p className="text-sm text-warn sm:text-base">{projects.length + moreProjects.length}</p>

          <Prompt command="open --links" className="mt-3" />
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm sm:text-base">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="text-prompt underline-offset-4 transition-colors hover:text-foreground hover:underline"
                >
                  [{link.label}]
                </a>
              </li>
            ))}
          </ul>
        </TerminalWindow>
      </FadeIn>

      <FadeIn delayMs={150} className="hidden md:block">
        <TerminalWindow title="headshot.png" bodyClassName="flex flex-col items-center gap-4 p-5">
          <Avatar src={profile.avatarSrc} name={profile.name} size={160} />
          <p className="font-mono text-xs text-muted">
            <span className="text-prompt">●</span> {profile.location}
          </p>
        </TerminalWindow>
      </FadeIn>
    </section>
  );
}
