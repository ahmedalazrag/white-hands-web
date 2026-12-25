import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchNewsArticleBySlug, fetchNewsArticles } from "@/lib/repository";
import { NewsDetailClient } from "@/components/pages/NewsDetailClient";

export async function generateStaticParams() {
  const articles = await fetchNewsArticles();
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await fetchNewsArticleBySlug(slug);
  if (!article) {
    return {
      title: "الخبر غير موجود",
    };
  }

  return {
    title: `${article.title.ar} | ${article.title.en}`,
    description: article.excerpt.ar,
    openGraph: {
      type: "article",
      publishedTime: article.date,
      title: article.title.ar,
      description: article.excerpt.ar,
      images: [
        {
          url: article.image ?? "/media/hero.jpg",
          width: 800,
          height: 1200,
          alt: article.title.ar,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title.ar,
      description: article.excerpt.ar,
      images: [article.image ?? "/media/hero.jpg"],
    },
  };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const allArticles = await fetchNewsArticles();
  const article = allArticles.find((item) => item.slug === slug);
  if (!article) {
    notFound();
  }

  const otherArticles = allArticles.filter((item) => item.slug !== slug);
  return <NewsDetailClient article={article} otherArticles={otherArticles} />;
}
