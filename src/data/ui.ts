import type { LocalizedText, ProjectFilterKey } from "./types";

export const uiCopy = {
  skipToContent: {
    en: "Skip to main content",
    pt: "Pular para o conteúdo principal",
  },
  masthead: {
    edition: {
      en: "ENGINEERING JOURNAL · EDITION 2026",
      pt: "JORNAL DE ENGENHARIA · EDIÇÃO 2026",
    },
    status: {
      en: "SÃO PAULO, BR · GMT-3",
      pt: "SÃO PAULO, BR · GMT-3",
    },
  },
  nav: {
    featured: { en: "Featured", pt: "Destaques" },
    archive: { en: "Archive", pt: "Arquivo" },
    experience: { en: "Experience", pt: "Experiência" },
    honors: { en: "Honors", pt: "Prêmios" },
    skills: { en: "Skills", pt: "Stack" },
  },
  hero: {
    kicker: {
      en: "FULL-STACK SOFTWARE ENGINEER · 5+ YEARS",
      pt: "ENGENHEIRO DE SOFTWARE FULL-STACK · 5+ ANOS",
    },
    viewWork: {
      en: "View Featured Work",
      pt: "Ver Projetos em Destaque",
    },
    downloadCv: {
      en: "Download CV",
      pt: "Baixar CV",
    },
    email: {
      en: "Email",
      pt: "E-mail",
    },
    impactHeading: {
      en: "VERIFIED PRODUCTION IMPACT",
      pt: "IMPACTO VERIFICADO EM PRODUÇÃO",
    },
  },
  sections: {
    featured: {
      index: "01",
      tag: "FEATURED_CASE_STUDIES",
      title: {
        en: "Featured Flagships",
        pt: "Projetos Principais",
      },
      subtitle: {
        en: "Four production platforms, systems, and open-source engines with full technical case studies.",
        pt: "Quatro plataformas em produção, sistemas e engines open-source com estudos de caso técnicos.",
      },
      readCaseStudy: {
        en: "Read Case Study",
        pt: "Ler Estudo de Caso",
      },
      visitLive: {
        en: "Live Site",
        pt: "Acessar Site",
      },
      viewRepo: {
        en: "Repository",
        pt: "Repositório",
      },
    },
    archive: {
      index: "02",
      tag: "COMPLETE_INDEX [11]",
      title: {
        en: "Project Archive",
        pt: "Arquivo Completo de Projetos",
      },
      subtitle: {
        en: "All 11 verified projects—production systems, open-source tools, award-winning hackathons, client sites, and UI prototypes clearly labeled.",
        pt: "Todos os 11 projetos verificados—sistemas em produção, ferramentas open-source, hackathons premiados, sites de clientes e protótipos de UI.",
      },
      showing: {
        en: "Showing",
        pt: "Exibindo",
      },
      of: {
        en: "of",
        pt: "de",
      },
      projectsWord: {
        en: "projects",
        pt: "projetos",
      },
    },
    experience: {
      index: "03",
      tag: "CAREER_LEDGER",
      title: {
        en: "Experience",
        pt: "Experiência",
      },
      subtitle: {
        en: "Chronological record across high-scale SaaS, international agency leadership, fintech/enterprise engineering, and AI research.",
        pt: "Histórico cronológico em SaaS de alta escala, liderança técnica internacional, engenharia corporativa e pesquisa em IA.",
      },
    },
    honors: {
      index: "04",
      tag: "HONORS_AND_ACADEMICS",
      title: {
        en: "Honors, Awards & Education",
        pt: "Prêmios, Reconhecimentos & Formação",
      },
      awardsLabel: {
        en: "AWARDS & HACKATHONS",
        pt: "PRÊMIOS & HACKATHONS",
      },
      educationLabel: {
        en: "EDUCATION",
        pt: "FORMAÇÃO ACADÊMICA",
      },
      languagesLabel: {
        en: "SPOKEN LANGUAGES",
        pt: "IDIOMAS",
      },
    },
    skills: {
      index: "05",
      tag: "SYSTEM_CAPABILITIES",
      title: {
        en: "Technical Skills",
        pt: "Competências Técnicas",
      },
      subtitle: {
        en: "Production-tested stack grouped by domain. No arbitrary percentage bars.",
        pt: "Stack validada em produção agrupada por domínio. Sem barras percentuais arbitrárias.",
      },
    },
  },
  filters: [
    { key: "all", label: { en: "All", pt: "Todos" } },
    { key: "production", label: { en: "Production & Products", pt: "Produção & Produtos" } },
    { key: "systems-ai", label: { en: "Systems & AI", pt: "Sistemas & IA" } },
    { key: "hackathons-academic", label: { en: "Hackathons & Academic", pt: "Hackathons & Acadêmico" } },
    { key: "client-prototypes", label: { en: "Client Sites & Prototypes", pt: "Sites & Protótipos" } },
  ] satisfies { key: ProjectFilterKey; label: LocalizedText }[],
  caseStudy: {
    backToPortfolio: {
      en: "Back to Portfolio",
      pt: "Voltar ao Portfólio",
    },
    roleLabel: { en: "ROLE", pt: "PAPEL" },
    stackLabel: { en: "TECHNICAL STACK", pt: "STACK TÉCNICA" },
    problemHeading: { en: "01 / Problem & Context", pt: "01 / Problema & Contexto" },
    architectureHeading: { en: "02 / Architecture & Execution", pt: "02 / Arquitetura & Execução" },
    impactHeading: { en: "03 / Measurable Impact", pt: "03 / Impacto Mensurável" },
    nextProject: { en: "Next Flagship", pt: "Próximo Destaque" },
    prevProject: { en: "Previous Flagship", pt: "Destaque Anterior" },
  },
  footer: {
    colophon: {
      en: "Built with static-first Next.js, TypeScript, and Tailwind CSS.",
      pt: "Construído com Next.js estático, TypeScript e Tailwind CSS.",
    },
    availability: {
      en: "São Paulo, Brazil (GMT-3) · Remote-ready worldwide",
      pt: "São Paulo, Brasil (GMT-3) · Disponível para trabalho remoto global",
    },
  },
} as const;
