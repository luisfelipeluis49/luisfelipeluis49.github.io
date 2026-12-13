import type { ExperienceItem } from "./types";

export const experiences: ExperienceItem[] = [
  {
    id: "aprova",
    company: "Aprova",
    role: {
      en: "Software Engineer",
      pt: "Engenheiro de Software",
    },
    location: {
      en: "Remote from Brazil",
      pt: "Remoto do Brasil",
    },
    period: {
      en: "Jan 2026 – Oct 2026",
      pt: "Jan 2026 – Out 2026",
    },
    stack: [
      "Angular",
      "NestJS",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "AWS",
      "SQS",
      "Terraform",
      "Vitest",
      "Jest",
      "Claude Code",
    ],
    bullets: [
      {
        en: "Migrated 4 monolith features to microservices (MongoDB → PostgreSQL) serving 21M users.",
        pt: "Migrou 4 features do monólito para microsserviços (MongoDB → PostgreSQL) atendendo 21M de usuários.",
      },
      {
        en: "Resolved concurrency issues across 5 core services using AWS SQS and managed AWS infrastructure with Terraform.",
        pt: "Resolveu problemas de concorrência em 5 serviços centrais com AWS SQS e gerenciou infraestrutura AWS via Terraform.",
      },
      {
        en: "Reduced development time by 80% through AI-first workflows (Claude Code) and reviewed 100+ AI-generated PRs.",
        pt: "Reduziu o tempo de desenvolvimento em 80% com fluxos AI-first (Claude Code) e revisou 100+ PRs gerados por IA.",
      },
    ],
  },
  {
    id: "bamhub",
    company: "BAMHUB Media",
    role: {
      en: "Lead Software Engineer & Full Stack Software Engineer",
      pt: "Lead Software Engineer & Engenheiro Full Stack",
    },
    location: {
      en: "Remote from Brazil",
      pt: "Remoto do Brasil",
    },
    period: {
      en: "Apr 2024 – Nov 2025",
      pt: "Abr 2024 – Nov 2025",
    },
    leadNote: {
      en: "Lead from Jan 2025",
      pt: "Tech Lead a partir de Jan 2025",
    },
    stack: [
      "Svelte 4/5",
      "Vite",
      "Capacitor",
      "TypeScript",
      "Node.js",
      "Fastify",
      "Supabase",
      "Mangopay",
      "Chart.js",
      "Vitest",
      "GitHub Copilot",
    ],
    bullets: [
      {
        en: "Led 5 engineers delivering 12 projects to 7 international clients, cutting bug-fixing time by 50% and hiring 3 of 7 candidates.",
        pt: "Liderou 5 engenheiros entregando 12 projetos para 7 clientes internacionais, reduzindo tempo de correção de bugs em 50% e contratando 3 de 7 candidatos.",
      },
      {
        en: "Refactored Moien API routes (+60% response time for 2M users) and migrated SvelteKit → Svelte + Vite + Capacitor (+200% render speed via CSR over SSR).",
        pt: "Refatorou rotas da API Moien (+60% em tempo de resposta para 2M de usuários) e migrou SvelteKit → Svelte + Vite + Capacitor (+200% em velocidade de renderização).",
      },
      {
        en: "Migrated JS Svelte 4 to TS Svelte 5, integrated Mangopay payments/wallets and Supabase Storage, and built a design system + Chart.js analytics across 6 product surfaces.",
        pt: "Migrou JS Svelte 4 para TS Svelte 5, integrou pagamentos/carteiras Mangopay e Supabase Storage, e construiu design system + Chart.js em 6 superfícies de produto.",
      },
    ],
  },
  {
    id: "dshow",
    company: "DSHOW",
    role: {
      en: "Full Stack Software Engineer",
      pt: "Engenheiro de Software Full Stack",
    },
    location: {
      en: "São Paulo, Brazil",
      pt: "São Paulo, Brasil",
    },
    period: {
      en: "Apr 2023 – Mar 2024",
      pt: "Abr 2023 – Mar 2024",
    },
    stack: ["JavaScript", "React", "Next.js", "Node.js", "Express", "PostgreSQL"],
    bullets: [
      {
        en: "Built and deployed a consumer-facing booking platform processing 30 monthly bookings.",
        pt: "Construiu e colocou em produção uma plataforma de reservas voltada ao consumidor processando 30 reservas mensais.",
      },
    ],
  },
  {
    id: "koode",
    company: "KOODE",
    role: {
      en: "Full Stack Software Engineer Jr.",
      pt: "Engenheiro de Software Full Stack Jr.",
    },
    location: {
      en: "São Paulo, Brazil",
      pt: "São Paulo, Brasil",
    },
    period: {
      en: "Jun 2022 – Dec 2022",
      pt: "Jun 2022 – Dez 2022",
    },
    stack: ["C#", ".NET", "TypeScript", "Angular", "Flutter", "Bootstrap", "JavaScript", "Nginx"],
    bullets: [
      {
        en: "Rebuilt the Travelex Confidence website (80% faster load time) and automated commission updates via RPA + .NET (saving 16h/month).",
        pt: "Reconstruiu o site da Travelex Confidence (80% mais rápido) e automatizou atualizações de comissão via RPA + .NET (economizando 16h/mês).",
      },
      {
        en: "Built the FAHZ Ambev internal platform in Angular + .NET + Nginx (Lighthouse 92) and integrated an Android/iOS identity proof SDK into a Flutter app.",
        pt: "Desenvolveu a plataforma interna FAHZ Ambev em Angular + .NET + Nginx (Lighthouse 92) e integrou SDK Android/iOS de prova de identidade em app Flutter.",
      },
    ],
  },
  {
    id: "solucx",
    company: "SoluCX",
    role: {
      en: "Summer Internship",
      pt: "Estágio de Verão",
    },
    location: {
      en: "São Paulo, Brazil",
      pt: "São Paulo, Brasil",
    },
    period: {
      en: "Jan 2022 – Apr 2022",
      pt: "Jan 2022 – Abr 2022",
    },
    stack: ["Python", "Google Apps Script", "Power BI"],
    bullets: [
      {
        en: "Built CX dashboards for Tribanco and Aero Boticário analyzing 5,000+ interactions and surfacing 3 key pain points.",
        pt: "Construiu dashboards de CX para Tribanco e Aero Boticário analisando 5.000+ interações e identificando 3 dores principais.",
      },
      {
        en: "Established campaign standards reducing operational costs by up to 30%.",
        pt: "Estabeleceu padrões de campanha reduzindo custos operacionais em até 30%.",
      },
    ],
  },
  {
    id: "huawei-usp",
    company: "Huawei - FUSP (USP)",
    role: {
      en: "AI Scientific Research Initiation",
      pt: "Iniciação Científica em IA",
    },
    location: {
      en: "São Paulo, Brazil",
      pt: "São Paulo, Brasil",
    },
    period: {
      en: "Jul 2021 – Mar 2022",
      pt: "Jul 2021 – Mar 2022",
    },
    stack: ["Python", "Docker", "Cloud", "CSV", "Pandas", "Texthero"],
    bullets: [
      {
        en: "Developed and deployed a Dockerized Industry 4.0 AI system to classify technical articles.",
        pt: "Desenvolveu e implantou um sistema de IA em Docker para Indústria 4.0 voltado à classificação de artigos técnicos.",
      },
    ],
  },
  {
    id: "barueri-health",
    company: "Barueri Municipal Health Department",
    role: {
      en: "IT Intern",
      pt: "Estagiário de TI",
    },
    location: {
      en: "Barueri, Brazil",
      pt: "Barueri, Brasil",
    },
    period: {
      en: "Mar 2019 – Jun 2020",
      pt: "Mar 2019 – Jun 2020",
    },
    stack: ["IT Operations", "Data Collection", "Spreadsheets"],
    bullets: [
      {
        en: "Supported municipal health IT operations, data collection, spreadsheets, and equipment logistics.",
        pt: "Apoiou operações municipais de TI na saúde, coleta de dados, planilhas e logística de equipamentos.",
      },
    ],
  },
];
