import { HomePageClient } from "@/components/pages/HomePageClient";
import {
  fetchNewsArticles,
  fetchPartners,
  fetchProgramSectorsWithCounts,
  fetchProjects,
  fetchSiteSettings,
} from "@/lib/repository";

export default async function HomePage() {
  const [siteSettings, projects, partners, news] = await Promise.all([
    fetchSiteSettings(),
    fetchProjects(),
    fetchPartners(),
    fetchNewsArticles(),
  ]);

  const sectors = await fetchProgramSectorsWithCounts(projects);
  const featured = projects.filter((p) => p.featured);
  const featuredProjects = (featured.length > 0 ? featured : projects).slice(0, 6);

  return (
    <HomePageClient
      siteSettings={siteSettings}
      sectors={sectors}
      featuredProjects={featuredProjects}
      partners={partners}
      news={news}
    />
  );
}
