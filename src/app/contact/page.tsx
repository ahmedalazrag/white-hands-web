import type { Metadata } from "next";
import { ContactPageClient } from "@/components/pages/ContactPageClient";
import { fetchContactChannels } from "@/lib/repository";

export const metadata: Metadata = {
  title: "اتصل بنا | Contact Us",
  description:
    "قنوات التواصل الرسمية الست لجمعية أيادي بيضاء الخيرية في ولاية القضارف، نموذج التواصل والشراكات، وآلية الملاحظات والشكاوى المجتمعية.",
};

export default async function ContactPage() {
  const channels = await fetchContactChannels();
  return <ContactPageClient channels={channels} />;
}
