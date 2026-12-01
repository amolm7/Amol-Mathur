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
      className="flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface text-muted transition-colors hover:border-prompt/60 hover:text-prompt"
    >
      <Icon size={18} />
    </a>
  );
}
