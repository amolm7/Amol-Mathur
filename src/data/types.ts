export interface Profile {
  name: string;
  tagline: string;
  /** Rotates in the Hero; first entry doubles as the static fallback (metadata, reduced-motion). */
  taglines: string[];
  school: string;
  gradDate: string;
  githubUrl: string;
  linkedinUrl: string;
  email: string;
  /** Placeholder path — drop the real file at /public/resume.pdf */
  resumeUrl: string;
  /** Leave undefined to render initials instead of a photo */
  avatarSrc?: string;
}

export type ProjectTheme = "violet" | "sky" | "cyan" | "rose";

export interface Project {
  slug: string;
  name: string;
  description: string;
  tech: string[];
  highlight?: string;
  githubUrl?: string;
  demoUrl?: string;
  imageSrc?: string;
  /** Single emoji shown on the placeholder card art until a real screenshot replaces it. */
  emoji: string;
  /** Gives each project card its own color identity instead of a uniform accent. */
  theme: ProjectTheme;
}

export interface ExperienceEntry {
  role: string;
  org: string;
  startDate: string;
  endDate: string;
  bullets: string[];
}

export interface SkillGroup {
  category: "Languages" | "Frameworks" | "ML/Data" | "Tools";
  items: string[];
}
