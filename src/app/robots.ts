import type { MetadataRoute } from "next";
import { baseUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/", "/go/"],
      },
      // Scrapers chinois non convertisseurs (CCBot, AhrefsBot, meta-webindexer et les bots SEO/GEO restent ouverts)
      {
        userAgent: "Bytespider",
        disallow: "/",
      },
      {
        userAgent: "YisouSpider",
        disallow: "/",
      },
    ],
    sitemap: [`${baseUrl}/sitemap.xml`, `${baseUrl}/news-sitemap.xml`],
    host: baseUrl,
  };
}
