import type { MetadataRoute } from "next";
import { fetchNewsArticles, fetchProjects } from "@/lib/repository";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://whitehands-sd.netlify.app"
).replace(/\/$/, "");

const CORE_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "", changeFrequency: "weekly", priority: 1.0 },
  { path: "/about", changeFrequency: "monthly", priority: 0.9 },
  { path: "/programs", changeFrequency: "monthly", priority: 0.9 },
  { path: "/projects", changeFrequency: "weekly", priority: 0.9 },
  { path: "/impact", changeFrequency: "monthly", priority: 0.85 },
  { path: "/partners", changeFrequency: "monthly", priority: 0.8 },
  { path: "/news", changeFrequency: "weekly", priority: 0.85 },
  { path: "/gallery", changeFrequency: "weekly", priority: 0.75 },
  { path: "/support", changeFrequency: "monthly", priority: 0.9 },
  { path: "/volunteer", changeFrequency: "monthly", priority: 0.8 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, articles] = await Promise.all([
    fetchProjects(),
    fetchNewsArticles(),
  ]);

  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = CORE_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const projectEntries: MetadataRoute.Sitemap = projects
    .filter((p) => p.isPublished !== false && Boolean(p.slug))
    .map((project) => ({
      url: `${SITE_URL}/projects/${project.slug}`,
      lastModified: now,
      changeFrequency: project.status === "ongoing" ? "monthly" : "yearly",
      priority: project.featured ? 0.85 : 0.75,
    }));

  const newsEntries: MetadataRoute.Sitemap = articles
    .filter((a) => a.isPublished !== false && Boolean(a.slug))
    .map((article) => {
      const parsedDate = article.date ? new Date(article.date) : now;
      const lastModified = Number.isNaN(parsedDate.getTime()) ? now : parsedDate;
      return {
        url: `${SITE_URL}/news/${article.slug}`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.75,
      };
    });

  return [...staticEntries, ...projectEntries, ...newsEntries];
}
