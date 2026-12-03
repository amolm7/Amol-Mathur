export interface Profile {
  name: string;
  /** One-line summary used in page metadata. */
  tagline: string;
  /** Typed out in the Hero; first entry doubles as the static fallback (screen readers, reduced motion). */
  taglines: string[];
  /** First-person introduction shown in the About section. */
  intro: string;
  interests: string[];
  school: string;
  degree: string;
  gradDate: string;
  location: string;
  siteUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  email: string;
  resumeUrl: string;
  /** Leave undefined to render initials instead of a photo */
  avatarSrc?: string;
}

export type ProjectTheme = "violet" | "sky" | "cyan" | "rose";

export interface CaseStudy {
  problem: string;
  /** Short architecture overview, one step or layer per line. */
  architecture?: string[];
  /** Key technical decisions and why they were made. */
  decisions: string[];
  outcome: string;
  /** What the prototype does not do yet — kept separate from what is implemented. */
  limitations?: string[];
}

export interface EvalResults {
  /** Qualifier shown with the numbers, e.g. "offline · synthetic data". */
  note: string;
  items: string[];
}

export interface Project {
  slug: string;
  name: string;
  /** Short subtitle shown under the name. */
  subtitle?: string;
  date?: string;
  /** Where/how it was built, e.g. "HackTX · team project". Leave undefined if not confirmed. */
  context?: string;
  summary: string;
  /** One line stating what I personally owned. */
  role: string;
  /** My individual contributions only. */
  contributions: string[];
  /** What the wider team built, so it isn't mistaken for my own work. */
  teamNote?: string;
  tech: string[];
  highlight?: string;
  evals?: EvalResults;
  /** Only confirmed links. */
  repoUrl?: string;
  demoUrl?: string;
  /** Caveat shown under the demo link, e.g. slow cold starts. */
  demoNote?: string;
  imageSrc?: string;
  theme: ProjectTheme;
  caseStudy?: CaseStudy;
}

export interface MinorProject {
  slug: string;
  name: string;
  date?: string;
  context?: string;
  summary: string;
  points: string[];
  tech: string[];
  highlight?: string;
}

export interface ExperienceEntry {
  role: string;
  org: string;
  /** e.g. "Internship" or "Career program", so program participation isn't read as employment. */
  kind?: string;
  location?: string;
  startDate: string;
  endDate: string;
  bullets: string[];
  /** A short first-person takeaway. */
  takeaway?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Education {
  school: string;
  degree: string;
  gradDate: string;
  coursework: string[];
}

export interface LeadershipEntry {
  title: string;
  /** First-person story; shows qualities through what happened rather than listing adjectives. */
  story: string;
  points: string[];
}
