import type { MetadataRoute } from "next";
import { getAllSlugs } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://uppow.net";
  const now = new Date();
  const main: MetadataRoute.Sitemap = [
    "",
    "/for-creators",
    "/for-brands",
    "/for-publishers",
    "/for-music-artists",
    "/for-production-services",
    "/our-brands",
    "/content-partnerships",
    "/ai-production",
    "/about",
    "/contacts",
    "/privacy-policy",
    "/thanks",
    "/thanks-creators-form",
    "/thanks-brands-form",
    "/blog",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));
  const blog: MetadataRoute.Sitemap = getAllSlugs().map((slug) => ({
    url: `${base}/blog/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));
  return [...main, ...blog];
}
