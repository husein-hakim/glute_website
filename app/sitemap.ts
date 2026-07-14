import type { MetadataRoute } from "next";
import { guides } from "./data";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://buttmaxx.app";
  return [
    { url: base, lastModified: new Date("2026-07-14"), changeFrequency: "weekly", priority: 1 },
    { url: `${base}/privacy`, lastModified: new Date("2026-07-14"), changeFrequency: "monthly", priority: 0.4 },
    ...guides.map((guide) => ({ url: `${base}/guides/${guide.slug}`, lastModified: new Date("2026-07-14"), changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
