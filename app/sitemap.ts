import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://codesublime.com";
  return [
    { url: baseUrl, changeFrequency: "monthly", priority: 1 },
    ...["about", "services", "portfolio", "contact"].map((page) => ({ url: `${baseUrl}/${page}`, changeFrequency: "monthly" as const, priority: 0.9 })),
    ...projects.map((project) => ({ url: `${baseUrl}/projects/${project.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
