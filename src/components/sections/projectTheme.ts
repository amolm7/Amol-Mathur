import type { ProjectTheme } from "@/data/types";

export const PROJECT_THEME_CLASSES: Record<
  ProjectTheme,
  { gradient: string; highlight: string; hoverBorder: string; index: string }
> = {
  violet: {
    gradient: "from-violet-500/20 via-violet-400/10 to-transparent",
    highlight: "text-violet-600 dark:text-violet-300",
    hoverBorder: "hover:border-violet-500/40",
    index: "text-violet-500/15",
  },
  sky: {
    gradient: "from-sky-500/20 via-sky-400/10 to-transparent",
    highlight: "text-sky-600 dark:text-sky-300",
    hoverBorder: "hover:border-sky-500/40",
    index: "text-sky-500/15",
  },
  cyan: {
    gradient: "from-cyan-500/20 via-cyan-400/10 to-transparent",
    highlight: "text-cyan-600 dark:text-cyan-300",
    hoverBorder: "hover:border-cyan-500/40",
    index: "text-cyan-500/15",
  },
  rose: {
    gradient: "from-rose-500/20 via-rose-400/10 to-transparent",
    highlight: "text-rose-600 dark:text-rose-300",
    hoverBorder: "hover:border-rose-500/40",
    index: "text-rose-500/15",
  },
};
