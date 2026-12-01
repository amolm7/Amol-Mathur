"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { Search } from "lucide-react";
import clsx from "clsx";
import { profile } from "@/data/profile";
import { useIsClient } from "@/hooks/useIsClient";

interface Command {
  id: string;
  label: string;
  hint: string;
  run: () => void;
}

function openExternal(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}

function jumpTo(hash: string) {
  document.querySelector(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", hash);
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const { resolvedTheme, setTheme } = useTheme();
  const isClient = useIsClient();
  const isMac = isClient && /Mac|iPhone|iPad/.test(navigator.userAgent);

  const commands = useMemo<Command[]>(
    () => [
      { id: "about", label: "cat about.md", hint: "About", run: () => jumpTo("#about") },
      { id: "projects", label: "ls ~/projects --featured", hint: "Featured projects", run: () => jumpTo("#projects") },
      { id: "experience", label: "git log --career", hint: "Experience", run: () => jumpTo("#experience") },
      { id: "more", label: "ls ~/projects/more", hint: "More projects", run: () => jumpTo("#more-projects") },
      { id: "education", label: "cat education.txt", hint: "Education", run: () => jumpTo("#education") },
      { id: "skills", label: "cat skills.json", hint: "Skills", run: () => jumpTo("#skills") },
      { id: "leadership", label: "cat leadership.md", hint: "Leadership", run: () => jumpTo("#leadership") },
      { id: "contact", label: "ping amol", hint: "Contact", run: () => jumpTo("#contact") },
      { id: "resume", label: "open resume.pdf", hint: "Resume", run: () => openExternal(profile.resumeUrl) },
      { id: "github", label: "open github", hint: "GitHub", run: () => openExternal(profile.githubUrl) },
      { id: "linkedin", label: "open linkedin", hint: "LinkedIn", run: () => openExternal(profile.linkedinUrl) },
      { id: "email", label: "mail amol", hint: "Email", run: () => (window.location.href = `mailto:${profile.email}`) },
      {
        id: "theme",
        label: "toggle --theme",
        hint: resolvedTheme === "dark" ? "Light mode" : "Dark mode",
        run: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
      },
    ],
    [resolvedTheme, setTheme]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => c.label.includes(q) || c.hint.toLowerCase().includes(q));
  }, [commands, query]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
    triggerRef.current?.focus();
  }, []);

  const runCommand = useCallback(
    (command: Command) => {
      close();
      command.run();
    },
    [close]
  );

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  function onInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && filtered[active]) {
      e.preventDefault();
      runCommand(filtered[active]);
    }
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open command palette"
        className="flex h-9 items-center gap-2 rounded-md border border-border bg-surface px-3 font-mono text-xs text-muted transition-colors hover:border-prompt/60 hover:text-prompt"
      >
        <Search size={14} aria-hidden="true" />
        <span className="hidden sm:inline">jump to…</span>
        <kbd className="hidden rounded border border-border px-1.5 py-0.5 text-[11px] sm:inline">{isMac ? "⌘K" : "Ctrl K"}</kbd>
      </button>

      {open && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center bg-black/50 px-4 pt-[15vh] backdrop-blur-sm" onClick={close}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-xl border border-border bg-surface font-mono shadow-2xl shadow-black/50"
          >
            <div className="flex items-center gap-3 border-b border-border px-4">
              <span aria-hidden="true" className="text-prompt">
                $
              </span>
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                onKeyDown={onInputKeyDown}
                placeholder="type a command…"
                aria-label="Search commands"
                aria-controls="command-list"
                aria-activedescendant={filtered[active] ? `cmd-${filtered[active].id}` : undefined}
                className="h-12 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted"
              />
              <kbd className="rounded border border-border px-1.5 py-0.5 text-[11px] text-muted">esc</kbd>
            </div>
            <ul id="command-list" role="listbox" className="max-h-80 overflow-y-auto p-2 text-sm">
              {filtered.length === 0 && <li className="px-3 py-3 text-muted">zsh: command not found: {query}</li>}
              {filtered.map((command, i) => (
                <li
                  key={command.id}
                  id={`cmd-${command.id}`}
                  role="option"
                  aria-selected={i === active}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => runCommand(command)}
                  className={clsx(
                    "flex cursor-pointer items-center justify-between rounded-md px-3 py-2.5",
                    i === active ? "bg-prompt/15 text-foreground" : "text-muted"
                  )}
                >
                  <span>{command.label}</span>
                  <span className="text-xs">{i === active ? "↵" : command.hint}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
