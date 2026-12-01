import type { ProjectTheme } from "@/data/types";

/** Each project gets one syntax-highlight color from the terminal palette. */
export const PROJECT_THEME_CLASSES: Record<ProjectTheme, { text: string; hoverBorder: string; glow: string }> = {
  violet: {
    text: "text-keyword",
    hoverBorder: "hover:border-keyword/60",
    glow: "from-keyword/15",
  },
  sky: {
    text: "text-path",
    hoverBorder: "hover:border-path/60",
    glow: "from-path/15",
  },
  cyan: {
    text: "text-prompt",
    hoverBorder: "hover:border-prompt/60",
    glow: "from-prompt/15",
  },
  rose: {
    text: "text-danger",
    hoverBorder: "hover:border-danger/60",
    glow: "from-danger/15",
  },
};
