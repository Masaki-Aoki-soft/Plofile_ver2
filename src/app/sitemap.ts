import type { MetadataRoute } from "next";
import { pages, siteUrl } from "@/lib/site";

// 最終更新日（ページの内容を更新したら書き換える）
const LAST_MODIFIED = new Date("2026-12-04");

export default function sitemap(): MetadataRoute.Sitemap {
  // src/lib/site.ts の pages に登録したページをすべて載せる
  return Object.values(pages).map((page) => ({
    url: page.path === "/" ? siteUrl : `${siteUrl}${page.path}`,
    lastModified: LAST_MODIFIED,
  }));
}
