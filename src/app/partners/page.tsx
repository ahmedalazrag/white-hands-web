import type { Metadata } from "next";
import { PartnersPageClient } from "@/components/pages/PartnersPageClient";
import { fetchPartners } from "@/lib/repository";

export const metadata: Metadata = {
  title: "الشركاء والتنسيق المؤسسي | Partners",
  description:
    "سجل الشراكات والتنسيق المؤسسي لجمعية أيادي بيضاء الخيرية في ولاية القضارف: منظمة ريس، مبادرة الواحد يورو بفرنسا، منظمة أصدقاء السلام والتنمية، تنسيقية المبادرات الشبابية، جمعية تكاتف الخيرية، وحكومة ولاية القضارف.",
};

export default async function PartnersPage() {
  const partners = await fetchPartners();
  return <PartnersPageClient partners={partners} />;
}
