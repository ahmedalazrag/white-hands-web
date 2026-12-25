import type { Metadata } from "next";
import { NewsPageClient } from "@/components/pages/NewsPageClient";
import { fetchNewsArticles } from "@/lib/repository";

export const metadata: Metadata = {
  title: "الأخبار والبيانات الرسمية | News & Dispatches",
  description:
    "البيانات الرسمية والأخبار الموثقة الصادرة عن جمعية أيادي بيضاء الخيرية بولاية القضارف، السودان.",
};

export default async function NewsPage() {
  const articles = await fetchNewsArticles();
  return <NewsPageClient articles={articles} />;
}
