export type Locale = "en" | "pt";

export type LocalizedText = {
  en: string;
  pt: string;
};

export type ProjectFilterKey =
  | "all"
  | "production"
  | "systems-ai"
  | "hackathons-academic"
  | "client-prototypes";

export type ProjectBadgeTone = "production" | "systems" | "award" | "client" | "prototype";

export interface ImpactMetric {
  id: string;
  value: string;
  label: LocalizedText;
  detail: LocalizedText;
  source: string;
}

export interface CaseStudyDetail {
  context: LocalizedText;
  problem: LocalizedText;
  architecture: LocalizedText[];
  impact: LocalizedText[];
  role: LocalizedText;
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  subtitle: LocalizedText;
  categoryLabel: LocalizedText;
  badgeTone: ProjectBadgeTone;
  filters: Exclude<ProjectFilterKey, "all">[];
  tier: 1 | 2 | 3;
  featured: boolean;
  isPrototype?: boolean;
  repositoryNote?: LocalizedText;
  summary: LocalizedText;
  highlightMetric?: LocalizedText;
  stack: string[];
  url: string;
  urlType: "live" | "repo";
  image?: string;
  imageCaption?: LocalizedText;
  caseStudy?: CaseStudyDetail;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: LocalizedText;
  location: LocalizedText;
  period: LocalizedText;
  leadNote?: LocalizedText;
  stack: string[];
  bullets: LocalizedText[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: LocalizedText;
  period: string;
}

export interface HonorItem {
  id: string;
  placement: LocalizedText;
  event: string;
  year: string;
  project: string;
  summary: LocalizedText;
  projectSlug?: string;
}

export interface SkillGroup {
  id: string;
  code: string;
  title: LocalizedText;
  items: string[];
}
