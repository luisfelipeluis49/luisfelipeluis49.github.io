import type { EducationItem, HonorItem } from "./types";

export const honors: HonorItem[] = [
  {
    id: "stark-bank",
    placement: {
      en: "1st Place",
      pt: "1º Lugar",
    },
    event: "Stark Bank AI Revolution Hackathon",
    year: "2024",
    project: "Arya",
    summary: {
      en: "Dual-agent fintech AI due diligence platform built on Google Cloud Platform.",
      pt: "Plataforma fintech de due diligence com dois agentes de IA na Google Cloud Platform.",
    },
    projectSlug: "arya",
  },
  {
    id: "btg-pactual",
    placement: {
      en: "1st Tech Solutions · 4th Overall",
      pt: "1º Soluções Tech · 4º Geral",
    },
    event: "BTG Pactual Open Finance Hackathon",
    year: "2022",
    project: "OpenCity / MetaverseServer",
    summary: {
      en: "3D mobile metaverse city simulation driven by real-time Open Finance events.",
      pt: "Simulação mobile 3D de cidade metaverso orientada por eventos de Open Finance.",
    },
    projectSlug: "opencity",
  },
  {
    id: "itb-tcc",
    placement: {
      en: "1st Place · 100% Grade",
      pt: "1º Lugar · Nota 100%",
    },
    event: "ITB Final Paper Project",
    year: "2020",
    project: "GEPETO",
    summary: {
      en: "TCC management and mobile teacher grading system for ITB/FIEB.",
      pt: "Sistema de gestão e avaliação mobile de TCC para ITB/FIEB.",
    },
    projectSlug: "gepeto",
  },
];

export const education: EducationItem[] = [
  {
    id: "fiap",
    institution: "FIAP",
    degree: {
      en: "Tecnólogo, Computer Programming, Specific Applications",
      pt: "Tecnólogo, Programação de Computadores, Aplicações Específicas",
    },
    period: "2023 – 2024",
  },
  {
    id: "usp",
    institution: "Escola Politécnica da USP",
    degree: {
      en: "B.S. Electrical Engineering",
      pt: "Bacharelado em Engenharia Elétrica",
    },
    period: "2021 – 2022",
  },
  {
    id: "itb",
    institution: "ITB Brasílio Flores de Azevedo",
    degree: {
      en: "Technical Certificate in IT",
      pt: "Ensino Técnico em Informática (TI)",
    },
    period: "2018 – 2020",
  },
];
