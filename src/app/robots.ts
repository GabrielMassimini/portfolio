import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/site";

// Diz aos buscadores que podem ler o site inteiro e onde está o sitemap.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
