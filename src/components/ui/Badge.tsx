export function Badge({ label }: { label: string }) {
  return (
    <span className="rounded border border-border bg-surface-2 px-2 py-0.5 font-mono text-xs text-string">
      {label}
    </span>
  );
}
