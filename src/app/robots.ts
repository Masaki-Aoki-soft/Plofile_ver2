import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/", // APIルートはクロール不要
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
