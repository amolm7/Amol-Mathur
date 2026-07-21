import { Mail, FileText } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { profile } from "@/data/profile";
import { Avatar } from "@/components/ui/Avatar";
import { IconLink } from "@/components/ui/IconLink";
import { FadeIn } from "@/components/ui/FadeIn";
import { RotatingTagline } from "@/components/ui/RotatingTagline";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full bg-accent-400/30 blur-3xl dark:bg-accent-500/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-accent-300/20 blur-3xl dark:bg-accent-600/10"
      />

      <div className="relative mx-auto flex max-w-5xl flex-col-reverse items-center gap-10 px-6 py-20 sm:py-28 md:flex-row md:justify-between">
        <FadeIn className="max-w-xl text-center md:text-left">
          <p className="mb-3 text-sm font-medium text-accent-600 dark:text-accent-400">
            Hey, I&apos;m Amol 👋
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{profile.name}</h1>
          <RotatingTagline lines={profile.taglines} className="mt-4 text-lg text-foreground/70" />
          <p className="text-sm text-foreground/50">
            {profile.school} · {profile.gradDate}
          </p>

          <div className="mt-8 flex justify-center gap-3 md:justify-start">
            <IconLink href={profile.githubUrl} label="GitHub" icon={GithubIcon} />
            <IconLink href={profile.linkedinUrl} label="LinkedIn" icon={LinkedinIcon} />
            <IconLink href={`mailto:${profile.email}`} label="Email" icon={Mail} external={false} />
            <IconLink href={profile.resumeUrl} label="Resume" icon={FileText} />
          </div>
        </FadeIn>
        <FadeIn delayMs={150}>
          <div className="transition-transform duration-300 ease-out hover:-rotate-6 hover:scale-105">
            <Avatar src={profile.avatarSrc} name={profile.name} size={160} />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
