import type { MinorProject, Project } from "./types";

/**
 * Only confirmed links belong here. As of this writing the Orbit repo is the only
 * confirmed project URL — add others once verified.
 */
export const projects: Project[] = [
  {
    slug: "orbit",
    name: "Orbit",
    context: "HackTX · team project",
    summary:
      "An AI-agent workspace where users describe work, assemble scoped capabilities, review results, and share reusable agent templates through an internal marketplace.",
    role: "I built the capability registry and the database layer underneath it.",
    contributions: [
      "Built the Python capability registry and its SQLite persistence layer, with transactional writes, JSON-field indexes, and audit records.",
      "Implemented department-scoped connection resolution and capability validation, tied to the exact capability version, connection, and department.",
      "Used MCP tool discovery against read-only fixtures to check which capabilities were actually available.",
      "Developed marketplace publishing and installation flows for agent and capability templates. Installs keep the reusable configuration but require fresh connection bindings.",
    ],
    teamNote:
      "The full repository also includes Meta/Gemini adapters, tool calling, human review, durable execution, a JavaScript/HTML/CSS interface, Docker packaging, and automated tests. Those were built across the team, not by me alone.",
    tech: ["Python", "FastAPI", "Pydantic", "SQLite", "SQL", "MCP"],
    repoUrl: "https://github.com/amolm7/Orbit",
    theme: "violet",
    caseStudy: {
      problem:
        "A shared agent template is only safe to reuse if it’s clear which capabilities it may use, with which connections, in which department, and if there’s a record of what changed.",
      decisions: [
        "Validation is pinned to the exact capability version, connection, and department, so a check that passed in one context isn’t assumed to hold in another.",
        "Installing a template keeps its reusable configuration but requires new connection bindings, so one department’s connections don’t carry over to another.",
        "Registry writes are transactional and leave audit records, so changes stay consistent and traceable.",
      ],
      outcome:
        "My takeaway: reusable agents need clear permissions, explicit validation boundaries, and persistent records — not just prompts.",
    },
  },
  {
    slug: "lablink",
    name: "LabLink",
    date: "May 2026",
    context: "Texas Convergent · team project",
    summary:
      "A full-stack platform that helps students discover faculty research opportunities and helps professors review applicants.",
    role: "I worked on matching, applicant workflows, authentication, and resume parsing.",
    contributions: [
      "Helped replace a keyword-based point system with a two-stage AI matching pipeline that uses vector embeddings to shortlist the top 50 candidates across 10+ attributes.",
      "Implemented semantic search.",
      "Developed research workflows for role postings, applications, applicant pipelines, and AI-assisted review for professors.",
      "Implemented authentication and row-level security with Supabase and PostgreSQL.",
      "Built in-browser PDF extraction with pdfjs-dist and used Gemini Flash to parse resumes and autofill applications.",
    ],
    teamNote: "Built with a cross-functional team of 10+ product managers, designers, and engineers.",
    tech: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "pdfjs-dist", "Gemini Flash", "Vector embeddings"],
    highlight: "Presented to 200+ people",
    theme: "sky",
    caseStudy: {
      problem:
        "Keyword matching missed relevant candidates when students and professors described similar interests in different words.",
      decisions: [
        "Matched on vector embeddings instead of keyword overlap, so similar interests line up even when the wording differs.",
        "Used a two-stage pipeline that shortlists the top 50 candidates using information across 10+ attributes.",
        "Parsed resumes in the browser with pdfjs-dist before passing the text to Gemini Flash for structured autofill.",
      ],
      outcome:
        "A more semantically informed matching workflow, which I presented to 200+ people at Texas Convergent.",
    },
  },
  {
    slug: "djwizard",
    name: "DJWizard",
    date: "June 2026",
    summary: "A natural-language music discovery app that turns a prompt into a curated Spotify playlist.",
    role: "I built the React interface and the Python/FastAPI backend.",
    contributions: [
      "Developed a React interface and a Python/FastAPI backend that uses Claude API tool calling to generate playlists.",
      "Integrated Spotify OAuth and Search APIs, verifying and retrieving each suggested track through Spotify.",
      "Used Spring Boot for backend functionality and applied distributed-systems concepts.",
      "Deployed on Vercel to 30+ beta users, then debugged integrations and iterated on their feedback.",
      "Used Claude Code for AI-assisted development, reviewing and testing the generated code, and built custom agents in Microsoft Copilot Studio.",
    ],
    tech: ["React", "Python", "FastAPI", "Spring Boot", "Claude API", "Spotify APIs", "Vercel", "Copilot Studio"],
    highlight: "30+ beta users",
    theme: "cyan",
  },
];

export const moreProjects: MinorProject[] = [
  {
    slug: "ut-wash",
    name: "UT Wash",
    date: "October 2025",
    context: "Hackathon project",
    summary: "A real-time laundry tracker showing availability across 25+ machines.",
    points: [
      "Built the web app with Next.js and TypeScript.",
      "Integrated Firebase authentication and real-time database sync, supporting updates from 500+ users.",
      "Wrote scheduling and conflict-handling logic so machine state changes stay consistent.",
    ],
    tech: ["Next.js", "TypeScript", "Firebase", "AWS", "Docker"],
    highlight: "500+ users · 25+ machines",
  },
  {
    slug: "nba-stats",
    name: "Most Crucial Stats for NBA Success",
    date: "August 2025",
    summary: "A machine learning project exploring which team statistics best predict NBA success.",
    points: [
      "Implemented logistic regression in Python and NumPy over 30+ metrics, including rebounds and three-point percentage.",
      "Created Matplotlib and seaborn visualizations of statistical trends and model results.",
      "Stored previous queries in Cosmos DB.",
    ],
    tech: ["Python", "NumPy", "Matplotlib", "seaborn", "Cosmos DB"],
    highlight: "80%+ prediction rate",
  },
  {
    slug: "systems",
    name: "Computer Architecture & Operating Systems",
    context: "Coursework",
    summary: "Low-level systems work in C/C++ on Linux/Unix.",
    points: [
      "Built a command-line interpreter and shell in C/C++, and completed memory-management lab work.",
      "Implemented and tested PIPE- and PIPE+ processor designs and simulations.",
      "Worked in the Pintos operating-system codebase, using GDB to trace execution and inspect program state.",
    ],
    tech: ["C", "C++", "Linux/Unix", "GDB", "Pintos"],
  },
  {
    slug: "huffman",
    name: "Huffman Compression",
    date: "December 2025",
    summary: "A Huffman compression project in Java.",
    points: ["Applied object-oriented design and used priority queues to build the encoding."],
    tech: ["Java"],
  },
];
