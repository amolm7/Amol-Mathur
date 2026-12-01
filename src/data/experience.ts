import type { ExperienceEntry } from "./types";

// Check every "Present" before publishing.
export const experience: ExperienceEntry[] = [
  {
    role: "STEM Aspire Program Participant",
    org: "Dell Technologies",
    kind: "Career program",
    startDate: "Aug 2026",
    endDate: "Dec 2026",
    bullets: [
      "Selected as one of 38 students for a four-month program focused on STEM career readiness and professional growth.",
      "Took part in one-to-one mentorship, workshops, and industry networking.",
      "Practiced market research and business modeling, and worked on explaining technical ideas to non-technical audiences.",
    ],
  },
  {
    role: "Software Engineer Intern",
    org: "Zetheta Algorithms",
    kind: "Internship",
    location: "Remote",
    startDate: "Jun 2026",
    endDate: "Aug 2026",
    bullets: [
      "Built an autonomous financial research agent in Python using a ReAct loop, retrieval-augmented generation, and 10+ tools spanning SEC EDGAR and financial APIs, integrated from their API documentation.",
      "Validated generated outputs through multi-source synthesis and fact verification, with a reported hallucination rate below 2%.",
      "Built an evaluation framework with 20+ metrics comparing agent outputs against human-written reports across eight difficulty tiers.",
      "Took part in Agile ceremonies and carried work through implementation, testing, documentation, and deployment.",
    ],
    takeaway:
      "Building the agent was only part of the problem. Evaluating its answers and checking its evidence is what made the outputs useful.",
  },
  {
    role: "Software Engineer",
    org: "Texas Convergent",
    location: "Austin, TX",
    startDate: "Dec 2025",
    endDate: "Present",
    bullets: [
      "Work with 10+ product managers, designers, and engineers on LabLink, a student–faculty research matching platform (see Projects).",
      "Translate student and faculty needs into full-stack features, including matching infrastructure and PostgreSQL-backed workflows.",
      "Write automated tests, take part in code reviews, and contribute to CI/CD.",
      "Presented LabLink to 200+ people at Texas Convergent.",
    ],
  },
];
