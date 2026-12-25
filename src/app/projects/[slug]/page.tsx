import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  fetchProjectBySlug,
  fetchProjects,
  getAdjacentProjects,
} from "@/lib/repository";
import { ProjectDetailClient } from "@/components/pages/ProjectDetailClient";

export async function generateStaticParams() {
  const projects = await fetchProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await fetchProjectBySlug(slug);
  if (!project) {
    return {
      title: "المشروع غير موجود",
    };
  }

  return {
    title: `${project.title.ar} | ${project.title.en}`,
    description: project.summary.ar,
    openGraph: {
      type: "article",
      title: project.title.ar,
      description: project.summary.ar,
      images: [
        {
          url: project.image ?? "/media/hero.jpg",
          width: 800,
          height: 1200,
          alt: project.title.ar,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title.ar,
      description: project.summary.ar,
      images: [project.image ?? "/media/hero.jpg"],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const allProjects = await fetchProjects();
  const project = allProjects.find((item) => item.slug === slug);
  if (!project) {
    notFound();
  }

  const { previous, next } = getAdjacentProjects(slug, allProjects);
  return <ProjectDetailClient project={project} previous={previous} next={next} />;
}
