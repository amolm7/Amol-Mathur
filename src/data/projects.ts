import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "djwizard",
    name: "DJWizard",
    description:
      "AI-powered music discovery app that turns natural-language prompts into curated Spotify playlists using Claude API tool calling.",
    tech: ["React", "Python", "FastAPI", "Claude API", "Spotify API"],
    highlight: "30+ beta users",
    emoji: "🎧",
    theme: "violet",
    // TODO: replace with real repo/demo URL
    githubUrl: "https://github.com/amolm7/DJWizard",
    demoUrl: "https://dj-wizard.vercel.app/",
  },
  {
    slug: "lablink",
    name: "LabLink",
    description:
      "Full-stack research platform matching students to faculty labs via a two-stage AI matching pipeline that uses vector embeddings to shortlist top candidates.",
    tech: ["Next.js", "Supabase", "Postgres", "Tailwind", "Gemini Flash"],
    highlight: "Resume autofill via pdfjs-dist + Gemini parsing",
    emoji: "🔬",
    theme: "sky",
    // TODO: replace with real repo/demo URL
    githubUrl: "https://github.com/amolm7/lablink",
    demoUrl: "#",
  },
  {
    slug: "ut-wash",
    name: "UT Wash",
    description:
      "Real-time laundry machine tracker showing live availability across dorms, built on Firebase realtime database and auth.",
    tech: ["Next.js", "TypeScript", "Firebase"],
    highlight: "25+ machines, 500+ users",
    emoji: "🧺",
    theme: "cyan",
    // TODO: replace with real repo/demo URL
    githubUrl: "https://github.com/amolm7/UTWash",
    demoUrl: "#",
  },
  {
    slug: "nba-stats-ml",
    name: "NBA Stats ML Project",
    description:
      "Logistic regression model predicting NBA player success from 30+ performance metrics, with visualizations exploring the strongest predictors.",
    tech: ["Python", "NumPy", "Pandas", "Matplotlib", "Seaborn"],
    highlight: "80%+ accuracy",
    emoji: "🏀",
    theme: "rose",
    // TODO: replace with real repo/demo URL
    githubUrl: "https://github.com/amolm7",
    demoUrl: "https://www.kaggle.com/code/amolma/how-to-succeed-in-the-modern-day-nba",
  },
];
