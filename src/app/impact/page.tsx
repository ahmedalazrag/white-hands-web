import type { Metadata } from "next";
import { ImpactPageClient } from "@/components/pages/ImpactPageClient";
import { fetchProjects, fetchSiteSettings } from "@/lib/repository";

export const metadata: Metadata = {
  title: "الأثر والتقارير | Impact & Reports",
  description:
    "مؤشرات الأثر الموثقة لجمعية أيادي بيضاء الخيرية (2018–2026)، سياسة صون كرامة المستفيدين، وتحميل الملف التعريفي المؤسسي 2027 بصيغة PDF.",
};

export default async function ImpactPage() {
  const [settings, projects] = await Promise.all([
    fetchSiteSettings(),
    fetchProjects(),
  ]);
  const ongoingProjects = projects.filter((p) => p.status === "ongoing");
  return (
    <ImpactPageClient
      stats={settings.stats}
      ongoingProjects={ongoingProjects}
      profilePdfUrl={settings.profilePdfUrl}
    />
  );
}
