"use client";

import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  Mail,
  MessageCircle,
  Phone,
  Send,
  UserCheck,
} from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { useToast } from "@/context/ToastContext";
import {
  getContactChannels,
  getCooperationTracks,
  getOrganizationMeta,
  submitInstitutionalForm,
} from "@/lib/repository";
import { t, UI_COPY } from "@/lib/i18n";
import type { ChannelKind, ContactChannel } from "@/types/institutional";
import { PageHero, SectionMarker } from "@/components/shared/EditorialComponents";
import {
  SlidingFilterTabs,
  type SlidingTabOption,
} from "@/components/motion/MotionPrimitives";

function ChannelIcon({ kind }: { kind: ChannelKind }) {
  switch (kind) {
    case "phone":
      return <Phone className="h-5 w-5" strokeWidth={1.75} />;
    case "whatsapp":
      return <MessageCircle className="h-5 w-5" strokeWidth={1.75} />;
    case "email":
      return <Mail className="h-5 w-5" strokeWidth={1.75} />;
    case "hours":
      return <Clock className="h-5 w-5" strokeWidth={1.75} />;
    case "facebook":
    case "linkedin":
      return <Globe className="h-5 w-5" strokeWidth={1.75} />;
  }
}

export function ContactPageClient({
  channels: initialChannels,
}: {
  channels?: ContactChannel[];
} = {}) {
  const { locale } = useLocale();
  const { showToast } = useToast();
  const org = getOrganizationMeta();
  const channels = initialChannels ?? getContactChannels();
  const tracks = getCooperationTracks();

  const [inquiryType, setInquiryType] = useState<"contact" | "partnership" | "feedback">("contact");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [message, setMessage] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState(""); // Silent honeypot
  const [submitting, setSubmitting] = useState(false);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !message.trim()) return;
    setSubmitting(true);
    try {
      const result = await submitInstitutionalForm({
        type: inquiryType,
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        organization: organization.trim() || undefined,
        message: message.trim(),
        locale,
        website_url: websiteUrl,
      });
      setReferenceId(result.referenceId);
      showToast(
        locale === "ar" ? "تم استلام رسالتك بنجاح" : "Your message has been received",
        {
          description:
            locale === "ar"
              ? `الرقم المرجعي: ${result.referenceId}`
              : `Reference ID: ${result.referenceId}`,
        }
      );
      setFullName("");
      setPhone("");
      setEmail("");
      setOrganization("");
      setMessage("");
      setWebsiteUrl("");
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : locale === "ar"
            ? "تعذر إرسال الرسالة حالياً. يرجى المحاولة مجدداً."
            : "Unable to send your message right now. Please try again.";
      showToast(
        locale === "ar" ? "تعذر الإرسال" : "Submission failed",
        { description: errorMessage }
      );
    } finally {
      setSubmitting(false);
    }
  };

  const formTabOptions: Array<SlidingTabOption<"contact" | "partnership" | "feedback">> =
    useMemo(
      () => [
        {
          id: "contact",
          label: locale === "ar" ? "استفسار عام" : "General Inquiry",
        },
        {
          id: "partnership",
          label: locale === "ar" ? "طلب شراكة" : "Partnership",
        },
        {
          id: "feedback",
          label: locale === "ar" ? "الملاحظات والمساءلة" : "Feedback (CFM)",
        },
      ],
      [locale]
    );

  return (
    <div className="bg-white">
      <PageHero
        tone="navy"
        eyebrow={locale === "ar" ? "التواصل الرسمي والشراكات" : "Official Contact & Partnerships Desk"}
        title={
          locale === "ar"
            ? "قنوات التواصل الرسمية لجمعية أيادي بيضاء الخيرية"
            : "Official Communication Channels — White Hands Charity Association"
        }
        description={
          locale === "ar"
            ? "نرحب بتواصل الجهات المانحة والشركاء وأفراد المجتمع المحلي للاستفسارات العامة، مقترحات الشراكة، أو آلية الملاحظات والشكاوى المجتمعية."
            : "Connect directly with our office in Gedaref State for general inquiries, institutional partnership proposals, or community feedback and accountability."
        }
        aside={
          <div className="rounded-xl border border-white/15 bg-white/5 p-5 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-[#de8a10]">
              <UserCheck className="h-4 w-4" strokeWidth={1.75} />
              <span className="font-[family-name:var(--font-readex)] text-xs font-semibold">
                {locale === "ar" ? "جهة الاتصال المعتمدة" : "Authorized Focal Point"}
              </span>
            </div>
            <p className="mt-2 font-[family-name:var(--font-readex)] text-sm font-bold text-white">
              {t(org.focalPoint.name, locale)}
            </p>
            <p className="text-xs text-slate-300">{t(org.focalPoint.role, locale)}</p>
          </div>
        }
      />

      {/* Main Split: 6 Official Channels + In-Site Contact/Partnership/CFM Form */}
      <section className="border-b border-[#094267]/12 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* 01: Official Channels */}
            <div className="lg:col-span-6">
              <SectionMarker
                number="01"
                label={locale === "ar" ? "القنوات الرسمية المعتمدة" : "Verified Office Channels"}
              />
              <h2 className="mt-3 font-[family-name:var(--font-readex)] text-2xl font-bold text-[#052942]">
                {locale === "ar"
                  ? "القنوات الرسمية الست المعتمدة"
                  : "Six Verified Communication Channels"}
              </h2>
              <p className="mt-2 text-sm text-[#64748b]">
                {locale === "ar"
                  ? "كافة قنوات التواصل الرسمية مع مكتب الجمعية بولاية القضارف."
                  : "All official phone, email, reception, and digital channels for our Gedaref office."}
              </p>

              <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {channels.map((channel) => {
                  const content = (
                    <div className="flex h-full flex-col justify-between rounded-xl border border-[#094267]/12 bg-[#faf9f6] p-5 transition-colors hover:border-[#094267]/35 hover:bg-white">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#eef5f9] text-[#094267]">
                            <ChannelIcon kind={channel.kind} />
                          </div>
                          {channel.external && (
                            <ExternalLink className="h-4 w-4 text-[#64748b]" strokeWidth={1.75} />
                          )}
                        </div>
                        <h3 className="mt-4 font-[family-name:var(--font-readex)] text-sm font-bold text-[#052942]">
                          {t(channel.label, locale)}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#64748b]">
                          {t(channel.description, locale)}
                        </p>
                      </div>

                      <p
                        dir={channel.kind === "hours" ? undefined : "ltr"}
                        className="tabular-nums mt-4 break-all font-[family-name:var(--font-readex)] text-xs font-semibold text-[#094267]"
                      >
                        {t(channel.displayValue, locale)}
                      </p>
                    </div>
                  );

                  if (channel.href) {
                    return (
                      <a
                        key={channel.id}
                        href={channel.href}
                        target={channel.external ? "_blank" : undefined}
                        rel={channel.external ? "noopener noreferrer" : undefined}
                        className="block"
                      >
                        {content}
                      </a>
                    );
                  }

                  return <div key={channel.id}>{content}</div>;
                })}
              </div>
            </div>

            {/* 02: In-Site Contact / Partnership / CFM Form */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[#094267]/14 bg-white p-6 shadow-sm sm:p-8">
                <SectionMarker
                  number="02"
                  label={locale === "ar" ? "أمانة المراسلات والمساءلة" : "Secretariat & CFM Desk"}
                />
                <h2 className="mt-3 font-[family-name:var(--font-readex)] text-xl font-bold text-[#052942]">
                  {locale === "ar"
                    ? "نموذج التواصل والشراكات وآلية الملاحظات"
                    : "Direct Contact, Partnership & Community Feedback Form"}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#64748b]">
                  {locale === "ar"
                    ? "تُعالج جميع المراسلات والملاحظات المجتمعية بسرية تامة ويتم الرد خلال 24 إلى 48 ساعة عمل رسمية."
                    : "All messages and Community Feedback Mechanism (CFM) reports are handled confidentially with a 24–48 business hour response window."}
                </p>

                {/* Animated Inquiry Type Selector */}
                <div className="mt-5 rounded-xl border border-[#094267]/12 bg-[#faf9f6] p-1.5">
                  <SlidingFilterTabs
                    options={formTabOptions}
                    value={inquiryType}
                    onChange={(val) => {
                      setInquiryType(val);
                      setReferenceId(null);
                    }}
                    layoutId="contact-inquiry-tabs"
                    tone="navy"
                    fullWidth
                    className="grid-cols-3"
                  />
                </div>

                {referenceId ? (
                  <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" strokeWidth={1.75} />
                      <div>
                        <h3 className="font-[family-name:var(--font-readex)] text-base font-bold text-emerald-950">
                          {locale === "ar"
                            ? "تم تسجيل رسالتك لدى أمانة المراسلات"
                            : "Your submission has been logged by our Secretariat"}
                        </h3>
                        <p className="mt-1.5 text-sm text-emerald-900">
                          {locale === "ar"
                            ? "شكراً لتواصلك مع جمعية أيادي بيضاء الخيرية. سيتولى الفريق المختص مراجعة رسالتك والرد عليك في أقرب وقت."
                            : "Thank you for contacting White Hands Charity Association. The relevant department will review your submission and respond promptly."}
                        </p>
                        <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#052942]">
                          <span>{t(UI_COPY.common.referenceNumber, locale)}:</span>
                          <span dir="ltr" className="tabular-nums text-[#094267]">
                            {referenceId}
                          </span>
                        </div>
                        <div className="mt-4">
                          <button
                            type="button"
                            onClick={() => setReferenceId(null)}
                            className="font-[family-name:var(--font-readex)] text-xs font-semibold text-[#094267] underline underline-offset-4"
                          >
                            {locale === "ar" ? "إرسال رسالة جديدة" : "Send another message"}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    {/* Silent anti-bot honeypot field */}
                    <input
                      type="text"
                      name="website_url"
                      value={websiteUrl}
                      onChange={(e) => setWebsiteUrl(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                    />
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block font-[family-name:var(--font-readex)] text-xs font-semibold text-[#052942]"
                        >
                          {locale === "ar" ? "الاسم الكامل *" : "Full Name *"}
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder={locale === "ar" ? "الاسم الثلاثي أو الكامل" : "Your full name"}
                          className="mt-1.5 w-full rounded-lg border border-[#e2e8f0] bg-[#faf9f6] px-3.5 py-2.5 text-sm text-[#0f172a] focus:border-[#094267] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block font-[family-name:var(--font-readex)] text-xs font-semibold text-[#052942]"
                        >
                          {locale === "ar" ? "رقم الهاتف أو واتساب *" : "Phone or WhatsApp *"}
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          dir="ltr"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+249 ..."
                          className="mt-1.5 w-full rounded-lg border border-[#e2e8f0] bg-[#faf9f6] px-3.5 py-2.5 text-sm text-[#0f172a] focus:border-[#094267] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block font-[family-name:var(--font-readex)] text-xs font-semibold text-[#052942]"
                        >
                          {locale === "ar" ? "البريد الإلكتروني" : "Email Address"}
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          dir="ltr"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@organization.org"
                          className="mt-1.5 w-full rounded-lg border border-[#e2e8f0] bg-[#faf9f6] px-3.5 py-2.5 text-sm text-[#0f172a] focus:border-[#094267] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-org"
                          className="block font-[family-name:var(--font-readex)] text-xs font-semibold text-[#052942]"
                        >
                          {locale === "ar" ? "الجهة / المنظمة (اختياري)" : "Organization (Optional)"}
                        </label>
                        <input
                          id="contact-org"
                          type="text"
                          value={organization}
                          onChange={(e) => setOrganization(e.target.value)}
                          placeholder={
                            locale === "ar" ? "اسم المنظمة أو الشركة" : "NGO, company, or initiative"
                          }
                          className="mt-1.5 w-full rounded-lg border border-[#e2e8f0] bg-[#faf9f6] px-3.5 py-2.5 text-sm text-[#0f172a] focus:border-[#094267] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-[family-name:var(--font-readex)] text-xs font-semibold text-[#052942]"
                      >
                        {locale === "ar" ? "تفاصيل الرسالة *" : "Message Details *"}
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={
                          inquiryType === "partnership"
                            ? locale === "ar"
                              ? "اذكر مجال الشراكة المقترح والقطاع المستهدف..."
                              : "Outline the proposed partnership scope and target sector..."
                            : inquiryType === "feedback"
                              ? locale === "ar"
                                ? "شاركنا ملاحظتك أو شكواك بكل سرية ليتم التعامل معها عبر وحدة المساءلة..."
                                : "Share your feedback or concern confidentially for review by our accountability desk..."
                              : locale === "ar"
                                ? "اكتب استفسارك هنا..."
                                : "Write your inquiry here..."
                        }
                        className="mt-1.5 w-full rounded-lg border border-[#e2e8f0] bg-[#faf9f6] px-3.5 py-2.5 text-sm text-[#0f172a] focus:border-[#094267] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#094267] px-5 py-3 font-[family-name:var(--font-readex)] text-sm font-semibold text-white transition-colors hover:bg-[#052942] disabled:opacity-60"
                    >
                      <Send className="h-4 w-4 text-[#de8a10]" strokeWidth={1.75} />
                      <span>
                        {submitting
                          ? t(UI_COPY.common.submitting, locale)
                          : t(UI_COPY.common.submit, locale)}
                      </span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Institutional Cooperation Pathways — Warm Paper */}
      <section className="bg-[#faf9f6] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-[family-name:var(--font-readex)] text-xl font-bold text-[#052942]">
            {locale === "ar" ? "مسارات التعاون والشراكة الأربعة" : "Four Official Cooperation Pathways"}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tracks.map((track) => (
              <div
                key={track.id}
                className="rounded-xl border border-[#094267]/12 bg-white p-5"
              >
                <span
                  dir="ltr"
                  className="tabular-nums font-[family-name:var(--font-readex)] text-xs font-bold text-[#de8a10]"
                >
                  {track.index}
                </span>
                <h3 className="mt-2 font-[family-name:var(--font-readex)] text-sm font-bold text-[#052942]">
                  {t(track.title, locale)}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#64748b]">
                  {t(track.description, locale)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
