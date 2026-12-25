import type { Metadata } from "next";
import { ProgramsPageClient } from "@/components/pages/ProgramsPageClient";
import { fetchProgramSectorsWithCounts } from "@/lib/repository";

export const metadata: Metadata = {
  title: "برامجنا | Core Programs",
  description:
    "القطاعات البرامجية الأربعة لجمعية أيادي بيضاء الخيرية في ولاية القضارف: الإغاثة والأمن الغذائي، الرعاية والتوعية الصحية، التعليم، والتمكين الاجتماعي والاقتصادي.",
};

export default async function ProgramsPage() {
  const sectors = await fetchProgramSectorsWithCounts();
  return <ProgramsPageClient sectors={sectors} />;
}
