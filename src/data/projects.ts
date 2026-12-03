import type { MinorProject, Project } from "./types";

/**
 * Only confirmed links belong here. As of this writing the Orbit repo is the only
 * confirmed project URL — add others once verified.
 */
export const projects: Project[] = [
  {
    slug: "meddata-escrow",
    name: "MedData Escrow",
    subtitle: "AI-powered procurement and payment workflows for medical research data",
    date: "November 2026",
    context: "PayPal AI Hackathon · team project",
    summary:
      "A marketplace where researchers describe their data needs, an agent evaluates matching datasets, and payment workflows coordinate authorization, delivery, and settlement. The prototype combines policy-controlled agents, usage-based billing, and privacy-aware data queries.",
    role: "I worked across the stack: payments and billing, the privacy-aware query engine, the agent and its evaluations, and the app and deployment.",
    contributions: [
      "Built a payment state machine on PayPal’s sandbox APIs covering authorization, capture, disputes, and an audit history of every transition.",
      "Added per-query billing with per-order spending caps, plus signed agent spending mandates that are enforced in code before every purchase.",
      "Compiled typed query plans into aggregate-only SQL, with privacy checks and small-cell suppression so results don’t expose small groups.",
      "Built agent tracing and replay for investigating decisions and failures, and an optional Claude integration through Amazon Bedrock with deterministic fallbacks.",
      "Wrote offline retrieval and hostile-model evaluations, then fixed the failures they surfaced.",
      "Exposed the marketplace through an MCP server and deployed the app on Render.",
    ],
    teamNote:
      "Built with Arham Doshi for the PayPal AI Hackathon. The repository is hosted on his GitHub account.",
    tech: ["Next.js", "TypeScript", "Node.js", "SQLite", "PostgreSQL", "PayPal APIs", "MCP", "Amazon Bedrock"],
    evals: {
      note: "offline evaluations · synthetic data",
      items: [
        "Retrieval MRR 0.846 on a held-out set, vs 0.664 for a word-overlap baseline",
        "Blocked 26/26 hostile-model test cases, after fixing the failures they found",
      ],
    },
    repoUrl: "https://github.com/hammy229/meddata-escrow",
    demoUrl: "https://meddata-escrow.onrender.com/demo",
    demoNote: "Free hosting; the first load can take up to a minute.",
    theme: "rose",
    caseStudy: {
      problem:
        "Buying research data means paying for a dataset before you know it fits, and letting an AI agent shop on your behalf means trusting it with money. The goal was a flow where payment waits until the data passes a check, and agents can’t act outside limits the buyer sets.",
      architecture: [
        "One Next.js app: researcher and vendor workspaces plus TypeScript API routes, with SQLite locally and PostgreSQL when hosted.",
        "Purchase flow: plain-English request → dataset match → sample check → PayPal authorization (funds held) → delivery link → capture → seller payout. A failed check voids the authorization, so the buyer isn’t charged.",
        "Query flow: plain-English question → typed query plan → aggregate-only SQL → privacy checks → metered, capped result.",
        "The agent works through a fixed set of tools; every run is recorded so it can be replayed.",
      ],
      decisions: [
        "Authorize first and capture later, so money only moves after the data passes its check.",
        "Spending limits live in signed mandates checked in code, so an agent can’t exceed them even if the model misbehaves.",
        "The model proposes a typed plan rather than SQL; the SQL is compiled from that plan.",
        "Every model step has a deterministic fallback, so the whole flow runs without model access.",
      ],
      outcome:
        "A working prototype with a live demo. The offline evaluations caught real bugs, including one model reply that ran 300 tool calls and a way to infer a hidden group’s size from published totals. Both are fixed.",
      limitations: [
        "Synthetic Synthea data only. No real patient data.",
        "PayPal runs in sandbox, and the hosted demo uses mock payments.",
        "Delivery links are mocked.",
        "Per-query fees are recorded in the app’s own ledger; charging them through PayPal isn’t wired up yet.",
        "Mandates are signed with a demo secret, not production key management.",
        "Claude on Bedrock hasn’t been evaluated. The numbers above come from offline runs on synthetic data.",
        "Not HIPAA- or PCI-certified.",
      ],
    },
  },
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
