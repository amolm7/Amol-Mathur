import type { SkillGroup } from "./types";

/** Grouped for scanning — not a claim of equal depth in every item. */
export const skills: SkillGroup[] = [
  {
    category: "Languages",
    items: ["Python", "Java", "C", "C++", "JavaScript", "TypeScript", "SQL", "HTML", "CSS"],
  },
  {
    category: "Web & backend",
    items: ["React", "React Native", "Next.js", "Node.js", "Flask", "FastAPI", "Spring Boot", "Tailwind CSS", "REST APIs"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "SQLite", "Supabase", "Firebase", "Cosmos DB"],
  },
  {
    category: "AI & ML",
    items: [
      "LLMs",
      "ReAct",
      "RAG",
      "Tool calling",
      "Vector embeddings",
      "Semantic search",
      "NLP",
      "BERT",
      "TF-IDF",
      "Logistic regression",
      "Model evaluation",
      "Precision/recall/F1",
      "Prompt engineering",
    ],
  },
  {
    category: "Libraries",
    items: ["Pandas", "NumPy", "PyTorch", "TensorFlow", "Matplotlib", "seaborn"],
  },
  {
    category: "AI dev tools",
    items: ["Claude Code", "Claude API", "Gemini Flash", "Microsoft Copilot Studio", "Custom Copilot agents", "MCP"],
  },
  {
    category: "Systems & delivery",
    items: ["Linux/Unix", "Git", "GitHub", "AWS", "Docker", "Kubernetes", "CI/CD", "GDB", "Distributed-systems concepts"],
  },
  {
    category: "Practices",
    items: [
      "Data structures & algorithms",
      "Object-oriented design",
      "Automated testing",
      "Debugging",
      "Code reviews",
      "Agile",
      "SDLC",
      "API documentation",
      "Technical documentation",
    ],
  },
  {
    category: "Analysis & communication",
    items: ["Market research", "Business modeling", "Presentations", "Cross-functional collaboration", "Excel", "Google Sheets"],
  },
];
