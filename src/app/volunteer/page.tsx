import type { Metadata } from "next";
import { VolunteerPageClient } from "@/components/pages/VolunteerPageClient";

export const metadata: Metadata = {
  title: "التطوع | Volunteer",
  description:
    "مسارات التطوع الأربعة واستمارة الانضمام إلى الفرق الميدانية التطوعية لجمعية أيادي بيضاء الخيرية بولاية القضارف.",
};

export default function VolunteerPage() {
  return <VolunteerPageClient />;
}
