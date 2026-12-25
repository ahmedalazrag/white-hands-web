import type { Metadata } from "next";
import { AboutPageClient } from "@/components/pages/AboutPageClient";
import { fetchGovernanceData, fetchSiteSettings } from "@/lib/repository";

export const metadata: Metadata = {
  title: "من نحن والحوكمة | About & Governance",
  description:
    "الوضع القانوني لجمعية أيادي بيضاء الخيرية المسجلة لدى مفوضية العون الإنساني بولاية القضارف منذ 2021، المسيرة المؤسسية، الرؤية والرسالة، الهيكل الإداري وآليات المساءلة وصون الكرامة.",
};

export default async function AboutPage() {
  const [settings, governance] = await Promise.all([
    fetchSiteSettings(),
    fetchGovernanceData(),
  ]);

  return (
    <AboutPageClient
      intro={settings.intro}
      profilePdfUrl={settings.profilePdfUrl}
      governance={governance}
    />
  );
}
