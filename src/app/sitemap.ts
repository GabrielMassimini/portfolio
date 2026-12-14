import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/site";

// Lista de páginas para os buscadores: a versão em português e a em inglês.
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { "pt-BR": siteUrl, en: `${siteUrl}/en` };
  return [
    { url: siteUrl, lastModified: "2026-12-14", changeFrequency: "monthly", priority: 1, alternates: { languages } },
    { url: `${siteUrl}/en`, lastModified: "2026-12-14", changeFrequency: "monthly", priority: 0.8, alternates: { languages } },
  ];
}
