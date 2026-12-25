import type { Metadata } from "next";
import { GalleryPageClient } from "@/components/pages/GalleryPageClient";
import { fetchGalleryItems } from "@/lib/repository";

export const metadata: Metadata = {
  title: "معرض الصور | Photo Gallery",
  description:
    "الأرشيف المرئي الميداني لجمعية أيادي بيضاء الخيرية بولاية القضارف الملتزم بضوابط صون كرامة المستفيدين.",
};

export default async function GalleryPage() {
  const items = await fetchGalleryItems();
  return <GalleryPageClient items={items} />;
}
