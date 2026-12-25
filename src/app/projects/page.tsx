import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ProjectsPageClient } from "@/components/pages/ProjectsPageClient";
import { fetchProjects } from "@/lib/repository";

export const metadata: Metadata = {
  title: "المشاريع الميدانية | Field Projects",
  description:
    "سجل 14 مشروعاً وبرنامجاً ميدانياً موثقاً لجمعية أيادي بيضاء الخيرية في ولاية القضارف بالسودان منذ عام 2018 وحتى 2026.",
};

export default async function ProjectsPage() {
  const projects = await fetchProjects();
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-white" />}>
      <ProjectsPageClient projects={projects} />
    </Suspense>
  );
}
