import { ComponentType, SVGProps } from "react";

interface IconLinkProps {
  href: string;
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement> & { size?: number }>;
  external?: boolean;
}

export function IconLink({ href, label, icon: Icon, external = true }: IconLinkProps) {
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground/10 text-foreground/70 transition-colors hover:border-accent-500/50 hover:text-accent-500"
    >
      <Icon size={18} />
    </a>
  );
}
