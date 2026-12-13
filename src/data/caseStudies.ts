import type { CaseStudyDetail } from "./types";

export const caseStudies: Record<string, CaseStudyDetail> = {
  moien: {
    context: {
      en: "Moien operates across Luxembourg and Europe, targeting 2M–10M users across web, iOS, and Android with complex landlord authorization flows and automated multi-party payment splits.",
      pt: "A Moien atua em Luxemburgo e na Europa visando 2M–10M de usuários em web, iOS e Android, com fluxos de autorização de proprietários e divisão automatizada de pagamentos.",
    },
    problem: {
      en: "API bottlenecks slowed core property and booking routes, while running SvelteKit SSR inside mobile Capacitor shells degraded rendering speed on iOS/Android. Meanwhile, a JavaScript Svelte 4 codebase increased regression risk across 6 product surfaces.",
      pt: "Gargalos na API desaceleravam rotas críticas de imóveis e reservas, enquanto rodar SvelteKit SSR dentro de Capacitor degradava a renderização em iOS/Android. Ao mesmo tempo, o código JS em Svelte 4 elevava o risco de regressões em 6 superfícies.",
    },
    architecture: [
      {
        en: "Refactored Node.js / Fastify API routes for 60% faster response times across high-traffic property and sublease workflows.",
        pt: "Refatoração de rotas da API em Node.js / Fastify entregando 60% mais velocidade de resposta em fluxos de imóveis e sublocação.",
      },
      {
        en: "Migrated SvelteKit to Svelte + Vite inside Capacitor for iOS and Android, shifting from SSR to CSR for 200% faster mobile rendering.",
        pt: "Migração de SvelteKit para Svelte + Vite dentro do Capacitor para iOS e Android, trocando SSR por CSR para 200% mais velocidade de renderização.",
      },
      {
        en: "Upgraded the frontend from JavaScript Svelte 4 to strictly typed TypeScript Svelte 5 with a shared design system and Chart.js analytics across 6 surfaces.",
        pt: "Migração do frontend de JS Svelte 4 para TypeScript Svelte 5 com design system compartilhado e gráficos Chart.js em 6 superfícies.",
      },
      {
        en: "Integrated Mangopay wallets/payments for automated revenue splits, Supabase Storage for property media, and third-party real estate APIs.",
        pt: "Integração de carteiras e pagamentos Mangopay para divisão automática de receitas, Supabase Storage e APIs imobiliárias de terceiros.",
      },
    ],
    impact: [
      {
        en: "60% API response time improvement serving a 2M–10M target user base.",
        pt: "Melhoria de 60% no tempo de resposta da API para base alvo de 2M–10M de usuários.",
      },
      {
        en: "200% faster rendering on iOS and Android via Capacitor + Vite CSR architecture.",
        pt: "Renderização 200% mais rápida em iOS e Android com arquitetura CSR em Capacitor + Vite.",
      },
      {
        en: "50% reduction in team bug-fixing time after TypeScript Svelte 5 migration and shared design system rollout.",
        pt: "Redução de 50% no tempo de correção de bugs após migração para TypeScript Svelte 5 e design system compartilhado.",
      },
    ],
    role: {
      en: "Lead Software Engineer & Full Stack Engineer (BAMHUB Media)",
      pt: "Lead Software Engineer & Engenheiro Full Stack (BAMHUB Media)",
    },
  },
  actaz: {
    context: {
      en: "Brazilian law firms typically juggle disconnected tools for their public site, CRM, procedural deadlines, DJEN court gazettes, document management (GED), and trust/firm accounting.",
      pt: "Escritórios de advocacia brasileiros costumam operar ferramentas desconectadas para site institucional, CRM, prazos processuais, DJEN, GED e financeiro.",
    },
    problem: {
      en: "Delivering deterministic legal deadline calculation, strict tenant isolation, auditable financial mutations, and compliance with LGPD/EOAB/CFOAB without operational sprawl across dozens of microservices.",
      pt: "Entregar cálculo determinístico de prazos processuais, isolamento estrito por escritório, auditoria financeira e conformidade LGPD/EOAB/CFOAB sem complexidade operacional excessiva.",
    },
    architecture: [
      {
        en: "Single compiled full-stack binary built with Rust (laravel-rust, migrating to Go/laravel-go) paired with Inertia v3, React, TypeScript, and Tailwind CSS v4.",
        pt: "Binário full-stack compilado em Rust (laravel-rust, em migração para Go/laravel-go) integrado com Inertia v3, React, TypeScript e Tailwind CSS v4.",
      },
      {
        en: "Shared-schema multi-tenancy scoped by firm_id on PostgreSQL 16+ with pgvector RAG for legal document retrieval.",
        pt: "Multi-tenancy em schema compartilhado isolado por firm_id no PostgreSQL 16+ com RAG via pgvector para busca jurídica.",
      },
      {
        en: "Row-locked financial database triggers ensuring atomic accounting integrity alongside deterministic deadline calculation and DJEN integration.",
        pt: "Triggers financeiros com row-locking garantindo integridade contábil atômica junto ao motor determinístico de prazos e integração DJEN.",
      },
      {
        en: "Hosts the Gammaro & Gonçalves Sociedade de Advogados institutional SSR website as its flagship Site/* module, backed by an automated multi-agent CI workflow.",
        pt: "Hospeda o site institucional SSR da Gammaro & Gonçalves Sociedade de Advogados como módulo Site/* principal, com CI automatizado multi-agente.",
      },
    ],
    impact: [
      {
        en: "545+ commits unifying website SSR, CRM, legal ops, GED, RBAC, and finances in one deployable binary.",
        pt: "545+ commits unificando site SSR, CRM, operações jurídicas, GED, RBAC e financeiro em um único binário.",
      },
      {
        en: "Built-in compliance architecture for LGPD, EOAB, CFOAB, and OAB Provimento 205/2021.",
        pt: "Arquitetura nativa de conformidade para LGPD, EOAB, CFOAB e Provimento OAB 205/2021.",
      },
    ],
    role: {
      en: "Creator & Principal Systems Engineer",
      pt: "Criador & Engenheiro de Sistemas Principal",
    },
  },
  ignis: {
    context: {
      en: "Global distributed teams frequently miss subtle cultural cues, idioms, and exact phrasing during high-stakes live calls—yet invasive meeting bots and voice recording violate enterprise privacy policies.",
      pt: "Times globais frequentemente perdem nuances culturais, expressões idiomáticas e termos exatos em reuniões ao vivo—porém bots invasivos e gravações de voz violam políticas corporativas de privacidade.",
    },
    problem: {
      en: "Delivering sub-second linguistic and cultural coaching privately alongside any meeting tool while honoring GDPR, LGPD, and EU AI Act privacy-by-design constraints.",
      pt: "Entregar orientação linguística e cultural em ~1 segundo de forma privada em qualquer ferramenta de reunião, respeitando GDPR, LGPD e EU AI Act por design.",
    },
    architecture: [
      {
        en: "Built on TypeScript and Deno for low-latency real-time speech and language intelligence pipelines.",
        pt: "Construído com TypeScript e Deno para pipelines de baixa latência em inteligência de fala e linguagem em tempo real.",
      },
      {
        en: "Botless sidecar companion working alongside Zoom, Microsoft Teams, Google Meet, Slack, WhatsApp, and in-room meetings without joining as a participant or storing voice recordings.",
        pt: "Companheiro sem bot operando ao lado de Zoom, Teams, Meet, Slack, WhatsApp e reuniões presenciais sem gravar áudio.",
      },
      {
        en: "Includes 5-minute spoken post-meeting role-play practice to reinforce phrasing and cultural patterns after live calls.",
        pt: "Inclui prática falada de role-play de 5 minutos pós-reunião para consolidar vocabulário e nuances culturais.",
      },
    ],
    impact: [
      {
        en: "Delivers private missing-word, false-friend, idiom, and cultural 'soft no' cues in ~1 second.",
        pt: "Entrega sugestões privadas de palavras, falsos cognatos, expressões e 'nãos suaves' em ~1 segundo.",
      },
      {
        en: "Privacy-by-design architecture aligned with GDPR, LGPD, and the EU AI Act (no meeting bot, no voice recording).",
        pt: "Arquitetura privacy-by-design alinhada à GDPR, LGPD e EU AI Act (sem bot na sala e sem gravação de voz).",
      },
    ],
    role: {
      en: "Product & Full-Stack AI Engineer",
      pt: "Engenheiro de Produto & IA Full-Stack",
    },
  },
  "lambda-pdf": {
    context: {
      en: "Generating PDFs inside AWS Lambda commonly relies on bundling headless Chromium/Puppeteer, causing bloated deployment layers, slow cold starts, and high memory footprints.",
      pt: "Gerar PDFs no AWS Lambda normalmente exige empacotar Chromium/Puppeteer headless, gerando pacotes pesados, cold starts lentos e alto consumo de memória.",
    },
    problem: {
      en: "Providing deterministic, fast HTML-to-PDF rendering inside serverless Lambda constraints without managing browser binaries or external sidecar services.",
      pt: "Oferecer renderização determinística e rápida de HTML para PDF dentro das restrições do AWS Lambda sem binários de navegador ou serviços externos.",
    },
    architecture: [
      {
        en: "Compiles Rust and the Skia graphics engine to WebAssembly via the wasm32-unknown-emscripten target.",
        pt: "Compila Rust e a engine gráfica Skia para WebAssembly via target wasm32-unknown-emscripten.",
      },
      {
        en: "Bundles the compiled WASM inline into a single AWS Lambda-friendly JavaScript/TypeScript module published as @aprova/lambda-pdf on JSR.",
        pt: "Empacota o WASM compilado inline em um único módulo JS/TS pronto para AWS Lambda, publicado como @aprova/lambda-pdf no JSR.",
      },
      {
        en: "Eliminates Chromium binary layers, IPC overhead, and browser lifecycle management in serverless functions.",
        pt: "Elimina layers de Chromium, overhead de IPC e gerenciamento de processos de navegador em funções serverless.",
      },
    ],
    impact: [
      {
        en: "Zero headless browser overhead for serverless PDF generation on AWS Lambda.",
        pt: "Zero overhead de navegador headless para geração serverless de PDFs no AWS Lambda.",
      },
      {
        en: "Published open-source package (@aprova/lambda-pdf on JSR) consumable with a single module import.",
        pt: "Pacote open-source publicado (@aprova/lambda-pdf no JSR) pronto para uso com importação única.",
      },
    ],
    role: {
      en: "Author & Systems Engineer",
      pt: "Autor & Engenheiro de Sistemas",
    },
  },
};
