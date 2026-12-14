import type { MetadataRoute } from "next";
import { featuredProjects } from "@/data/projects";

export const dynamic = "force-static";

const BASE_URL = "https://portfolio-three-taupe-87.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      lastModified: new Date("2026-12-13"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];

  const projectPages: MetadataRoute.Sitemap = featuredProjects.map((project) => ({
    url: `${BASE_URL}/projects/${project.slug}/`,
    lastModified: new Date("2026-12-13"),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticPages, ...projectPages];
}
