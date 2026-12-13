import type { SkillGroup } from "./types";

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    code: "LANG",
    title: {
      en: "Languages",
      pt: "Linguagens",
    },
    items: ["TypeScript", "JavaScript", "Rust", "Go", "Python", "C#", "Java", "Dart", "SQL / T-SQL"],
  },
  {
    id: "frontend-mobile",
    code: "UI/MOB",
    title: {
      en: "Frontend & Mobile",
      pt: "Frontend & Mobile",
    },
    items: [
      "Svelte 4/5",
      "React",
      "Next.js",
      "Angular",
      "Vite",
      "Capacitor (iOS/Android)",
      "Tailwind CSS",
      "Inertia v3",
      "HTMX",
      "Flutter",
      "Chart.js",
      "Material UI",
    ],
  },
  {
    id: "backend-data",
    code: "SYS/DB",
    title: {
      en: "Backend & Data",
      pt: "Backend & Dados",
    },
    items: [
      "Node.js",
      "NestJS",
      "Fastify",
      "Express",
      "Deno",
      ".NET / ASP.NET",
      "PostgreSQL (pgvector)",
      "MongoDB",
      "Supabase",
      "Google BigQuery",
      "Mangopay",
      "WebAssembly / Skia",
    ],
  },
  {
    id: "cloud-devops",
    code: "OPS/QA",
    title: {
      en: "Cloud, DevOps & Testing",
      pt: "Cloud, DevOps & Testes",
    },
    items: [
      "AWS (Lambda, SQS, RDS, S3, API Gateway)",
      "Terraform",
      "Docker",
      "GCP App Engine",
      "Cloudflare Pages",
      "Vercel",
      "Nginx",
      "Vitest",
      "Jest",
      "CI/CD",
    ],
  },
  {
    id: "ai-workflows",
    code: "AI/ENG",
    title: {
      en: "AI Workflows",
      pt: "Fluxos de IA",
    },
    items: [
      "Claude Code",
      "GitHub Copilot",
      "Multi-Agent CI Workflows",
      "LLM Evaluation & Dual-Agent Systems",
      "pgvector RAG",
      "AI-Generated PR Review (100+ PRs)",
    ],
  },
];
