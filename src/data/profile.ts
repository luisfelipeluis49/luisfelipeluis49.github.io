import type { ImpactMetric, LocalizedText } from "./types";

export const profile = {
  name: "Luís Silva",
  role: {
    en: "Full-Stack Software Engineer",
    pt: "Engenheiro de Software Full-Stack",
  } satisfies LocalizedText,
  location: {
    en: "São Paulo, Brazil",
    pt: "São Paulo, Brasil",
  } satisfies LocalizedText,
  timezone: "GMT-3",
  experienceYears: "5+",
  headline: {
    en: "Production systems, engineering leadership, and AI-first delivery.",
    pt: "Sistemas em produção, liderança técnica e entregas orientadas por IA.",
  } satisfies LocalizedText,
  bio: {
    en: "Full-Stack Software Engineer with 5+ years of experience building high-scale web, mobile, and distributed systems. From migrating 21M-user monolith workloads to microservices and leading international engineering teams to shipping Rust/WASM and AI-first production software.",
    pt: "Engenheiro de Software Full-Stack com 5+ anos de experiência construindo sistemas web, mobile e distribuídos em alta escala. Da migração de módulos de monólito para microsserviços atendendo 21M de usuários à liderança de times internacionais e sistemas em Rust/WASM e IA.",
  } satisfies LocalizedText,
  links: {
    email: "luisfelipeluis49@gmail.com",
    mailto: "mailto:luisfelipeluis49@gmail.com",
    github: "https://github.com/luisfelipeluis49",
    linkedin: "https://www.linkedin.com/in/luis-santana-silva",
    cv: {
      en: "/LuisSilvaCV.pdf",
      pt: "/LuisSilvaCVPTBR.pdf",
    },
  },
  spokenLanguages: [
    {
      name: { en: "Portuguese", pt: "Português" },
      level: { en: "Native", pt: "Nativo" },
    },
    {
      name: { en: "English", pt: "Inglês" },
      level: { en: "C1 · Full Professional", pt: "C1 · Profissional Pleno" },
    },
    {
      name: { en: "Spanish", pt: "Espanhol" },
      level: { en: "B1", pt: "B1" },
    },
    {
      name: { en: "French", pt: "Francês" },
      level: { en: "A1", pt: "A1" },
    },
  ],
  impactMetrics: [
    {
      id: "aprova-scale",
      value: "21M",
      label: {
        en: "Users Migrated",
        pt: "Usuários Migrados",
      },
      detail: {
        en: "4 monolith features moved to microservices (MongoDB → PostgreSQL)",
        pt: "4 features de monólito migradas para microsserviços (MongoDB → PostgreSQL)",
      },
      source: "Aprova",
    },
    {
      id: "ai-delivery",
      value: "80%",
      label: {
        en: "Faster Delivery",
        pt: "Entregas Mais Rápidas",
      },
      detail: {
        en: "AI-first workflows with Claude Code; 100+ AI-generated PRs reviewed",
        pt: "Fluxos AI-first com Claude Code; 100+ PRs gerados por IA revisados",
      },
      source: "Aprova",
    },
    {
      id: "team-leadership",
      value: "5 · 12 · 7",
      label: {
        en: "Eng · Projects · Clients",
        pt: "Devs · Projetos · Clientes",
      },
      detail: {
        en: "Led 5 engineers across 12 projects for 7 international clients (-50% bug-fix time)",
        pt: "Liderou 5 engenheiros em 12 projetos para 7 clientes internacionais (-50% tempo de bugs)",
      },
      source: "BAMHUB Media",
    },
    {
      id: "moien-perf",
      value: "60% / 200%",
      label: {
        en: "API & Render Speedup",
        pt: "Ganho em API e Render",
      },
      detail: {
        en: "Moien API refactor (2M–10M target users) & Svelte + Vite + Capacitor CSR migration",
        pt: "Refatoração de API Moien (2M–10M usuários alvo) e migração CSR em Capacitor",
      },
      source: "Moien / BAMHUB",
    },
  ] satisfies ImpactMetric[],
} as const;
