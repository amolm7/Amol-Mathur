import { Mail, FileText } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { profile } from "@/data/profile";
import { IconLink } from "@/components/ui/IconLink";
import { Prompt } from "@/components/ui/Prompt";

export function Footer() {
  return (
    <footer id="contact" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col items-start gap-5 px-6 py-14">
        <h2 className="sr-only">Contact</h2>
        <Prompt command="ping amol" />
        <p className="max-w-lg font-mono text-sm text-muted">
          <span className="text-prompt">64 bytes from amol:</span> always happy to talk about AI products,
          linguistics, or the next project. Reach out.
        </p>
        <div className="flex gap-3">
          <IconLink href={`mailto:${profile.email}`} label="Email" icon={Mail} external={false} />
          <IconLink href={profile.githubUrl} label="GitHub" icon={GithubIcon} />
          <IconLink href={profile.linkedinUrl} label="LinkedIn" icon={LinkedinIcon} />
          <IconLink href={profile.resumeUrl} label="Resume" icon={FileText} />
        </div>
        <p className="font-mono text-xs text-muted">
          © {new Date().getFullYear()} {profile.name} · built with Next.js · press{" "}
          <kbd className="rounded border border-border px-1">⌘K</kbd> to navigate
        </p>
      </div>
    </footer>
  );
}
