export function Badge({ label }: { label: string }) {
  return (
    <span className="rounded-full border border-accent-500/30 bg-accent-500/10 px-3 py-1 text-xs font-medium text-accent-700 dark:text-accent-300">
      {label}
    </span>
  );
}
