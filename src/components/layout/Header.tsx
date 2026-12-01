import { ThemeToggle } from "./ThemeToggle";
import { CommandPalette } from "./CommandPalette";

const navLinks = [
  { href: "#about", label: "about" },
  { href: "#projects", label: "projects" },
  { href: "#experience", label: "experience" },
  { href: "#skills", label: "skills" },
  { href: "#contact", label: "contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-3">
        <a href="#" className="font-mono text-sm">
          <span className="text-prompt">amol</span>
          <span className="text-muted">@</span>
          <span className="text-foreground">portfolio</span>
          <span className="text-muted">:~$</span>
        </a>
        <nav className="hidden items-center gap-6 font-mono text-sm text-muted md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-prompt">
              <span className="text-path">./</span>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <CommandPalette />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
