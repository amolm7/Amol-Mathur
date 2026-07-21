import { Mail, FileText } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { profile } from "@/data/profile";
import { IconLink } from "@/components/ui/IconLink";

export function Footer() {
  return (
    <footer id="contact" className="border-t border-foreground/10">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 py-14 text-center">
        <p className="max-w-md text-foreground/70">
          Always happy to talk about AI products, linguistics, or the next project. Reach out.
        </p>
        <div className="flex gap-3">
          <IconLink href={`mailto:${profile.email}`} label="Email" icon={Mail} external={false} />
          <IconLink href={profile.githubUrl} label="GitHub" icon={GithubIcon} />
          <IconLink href={profile.linkedinUrl} label="LinkedIn" icon={LinkedinIcon} />
          <IconLink href={profile.resumeUrl} label="Resume" icon={FileText} />
        </div>
        <p className="text-sm text-foreground/50">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </footer>
  );
}
