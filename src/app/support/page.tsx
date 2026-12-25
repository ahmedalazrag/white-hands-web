import type { Metadata } from "next";
import { SupportPageClient } from "@/components/pages/SupportPageClient";
import { fetchBankAccounts, fetchSiteSettings } from "@/lib/repository";

export const metadata: Metadata = {
  title: "ادعمنا | Support Us",
  description:
    "الحسابات المصرفية الرسمية الثلاثة لجمعية أيادي بيضاء الخيرية (بنك الخرطوم/بنكك، بنك فيصل/فوري، بنك أمدرمان الوطني/أوكاش) ومسارات الشراكة والدعم العيني.",
};

export default async function SupportPage() {
  const [banks, settings] = await Promise.all([
    fetchBankAccounts(),
    fetchSiteSettings(),
  ]);
  return (
    <SupportPageClient
      banks={banks}
      profilePdfUrl={settings.profilePdfUrl}
    />
  );
}
