"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, MapPin, Send, ShieldCheck, Users } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { useToast } from "@/context/ToastContext";
import { getVolunteerTracks, submitInstitutionalForm } from "@/lib/repository";
import { t, UI_COPY } from "@/lib/i18n";
import { PageHero, SectionMarker } from "@/components/shared/EditorialComponents";

export function VolunteerPageClient() {
  const { locale } = useLocale();
  const { showToast } = useToast();
  const tracks = getVolunteerTracks();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [locality, setLocality] = useState("");
  const [selectedTrack, setSelectedTrack] = useState(tracks[0]?.id ?? "field-relief");
  const [skills, setSkills] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState(""); // Silent honeypot
  const [pledgeAccepted, setPledgeAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !skills.trim() || !pledgeAccepted) return;
    setSubmitting(true);
    try {
      const result = await submitInstitutionalForm({
        type: "volunteer",
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        locality: locality.trim() || undefined,
        track: selectedTrack,
        message: skills.trim(),
        locale,
        website_url: websiteUrl,
      });
      setReferenceId(result.referenceId);
      showToast(
        locale === "ar"
          ? "تم استلام طلب التطوع بنجاح"
          : "Volunteer application submitted successfully",
        {
          description:
            locale === "ar"
              ? `رقم المتابعة: ${result.referenceId} — ستتواصل معك وحدة المتطوعين قريباً.`
              : `Tracking ID: ${result.referenceId} — Our Volunteers Unit will follow up shortly.`,
        }
      );
      setFullName("");
      setPhone("");
      setEmail("");
      setLocality("");
      setSkills("");
      setWebsiteUrl("");
      setPledgeAccepted(false);
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : locale === "ar"
            ? "تعذر إرسال الطلب حالياً. يرجى المحاولة مجدداً."
            : "Unable to submit right now. Please try again.";
      showToast(
        locale === "ar" ? "تعذر إرسال الطلب" : "Submission failed",
        { description: errorMessage }
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white">
      <PageHero
        tone="paper"
        eyebrow={locale === "ar" ? "وحدة المتطوعين — ولاية القضارف" : "Volunteers Unit — Gedaref State"}
        title={
          locale === "ar"
            ? "انضم إلى الفرق الميدانية التطوعية لجمعية أيادي بيضاء"
            : "Join the Field Volunteer Teams of White Hands Charity Association"
        }
        description={
          locale === "ar"
            ? "يقود المتطوعون والمبادرون من أبناء وبنات ولاية القضارف برامج الإغاثة الطارئة، وحملات التوعية الصحية، ومبادرات دعم الطلاب منذ عام 2018."
            : "Local volunteers across Gedaref State drive our emergency relief distributions, rural health awareness outreach, and student academic support programs."
        }
      />

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* 01: 4 Volunteer Tracks */}
            <div className="lg:col-span-6">
              <SectionMarker
                number="01"
                label={locale === "ar" ? "مسارات التطوع الأربعة" : "Four Volunteer Tracks"}
              />
              <h2 className="mt-3 font-[family-name:var(--font-readex)] text-2xl font-bold text-[#052942]">
                {locale === "ar"
                  ? "اختر المسار الأنسب لخبراتك ومهاراتك"
                  : "Choose the Track Aligned With Your Skills"}
              </h2>

              <div className="mt-7 space-y-4">
                {tracks.map((track) => {
                  const active = selectedTrack === track.id;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => setSelectedTrack(track.id)}
                      className={`block w-full rounded-2xl border p-5 text-start transition-all ${
                        active
                          ? "border-[#094267] bg-[#eef5f9]/75 shadow-sm"
                          : "border-[#094267]/12 bg-white hover:border-[#094267]/35"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                              active
                                ? "bg-[#094267] text-[#de8a10]"
                                : "bg-[#faf9f6] text-[#094267]"
                            }`}
                          >
                            <Users className="h-4 w-4" strokeWidth={1.75} />
                          </span>
                          <h3 className="font-[family-name:var(--font-readex)] text-sm font-bold text-[#052942]">
                            {t(track.title, locale)}
                          </h3>
                        </div>

                        <span className="inline-flex items-center gap-1 rounded-full border border-[#094267]/12 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#334155]">
                          <MapPin className="h-3 w-3 text-[#de8a10]" strokeWidth={1.75} />
                          <span>{t(track.commitment, locale)}</span>
                        </span>
                      </div>

                      <p className="mt-3 text-xs leading-relaxed text-[#334155]">
                        {t(track.description, locale)}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 02: In-Site Volunteer Application Form */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[#094267]/14 bg-white p-6 shadow-sm sm:p-8">
                <SectionMarker
                  number="02"
                  label={locale === "ar" ? "استمارة الانضمام الرسمية" : "Official Application"}
                />
                <h2 className="mt-3 font-[family-name:var(--font-readex)] text-xl font-bold text-[#052942]">
                  {locale === "ar" ? "استمارة طلب التطوع الميداني" : "Official Volunteer Application Form"}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#64748b]">
                  {locale === "ar"
                    ? "تُحفظ بيانات المتطوعين بسرية تامة لدى وحدة المتطوعين بجمعية أيادي بيضاء الخيرية ولا تُشارك مع أي طرف خارجي."
                    : "Volunteer details are stored confidentially by the White Hands Volunteers Unit and are never shared with external parties."}
                </p>

                {referenceId ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6"
                  >
                    <div className="flex items-start gap-3.5">
                      <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" strokeWidth={1.75} />
                      <div>
                        <h3 className="font-[family-name:var(--font-readex)] text-base font-bold text-emerald-950">
                          {locale === "ar"
                            ? "شكراً لتقديمك — تم تسجيل طلب التطوع بنجاح"
                            : "Application Received — Thank You for Volunteering"}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-emerald-900">
                          {locale === "ar"
                            ? "ستقوم وحدة المتطوعين بمراجعة استمارتك والتواصل معك لإدراجك في برامج التأهيل والفرق الميدانية القادمة."
                            : "Our Volunteers Unit will review your application and contact you regarding onboarding and upcoming field deployments."}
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
                            {locale === "ar" ? "تقديم طلب آخر" : "Submit another application"}
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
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
                          htmlFor="vol-name"
                          className="block font-[family-name:var(--font-readex)] text-xs font-semibold text-[#052942]"
                        >
                          {locale === "ar" ? "الاسم الكامل *" : "Full Name *"}
                        </label>
                        <input
                          id="vol-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder={locale === "ar" ? "الاسم الكامل" : "Your full name"}
                          className="mt-1.5 w-full rounded-lg border border-[#e2e8f0] bg-[#faf9f6] px-3.5 py-2.5 text-sm text-[#0f172a] focus:border-[#094267] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="vol-phone"
                          className="block font-[family-name:var(--font-readex)] text-xs font-semibold text-[#052942]"
                        >
                          {locale === "ar" ? "رقم الهاتف (أو واتساب) *" : "Phone Number *"}
                        </label>
                        <input
                          id="vol-phone"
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
                          htmlFor="vol-email"
                          className="block font-[family-name:var(--font-readex)] text-xs font-semibold text-[#052942]"
                        >
                          {locale === "ar" ? "البريد الإلكتروني (اختياري)" : "Email (Optional)"}
                        </label>
                        <input
                          id="vol-email"
                          type="email"
                          dir="ltr"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@example.com"
                          className="mt-1.5 w-full rounded-lg border border-[#e2e8f0] bg-[#faf9f6] px-3.5 py-2.5 text-sm text-[#0f172a] focus:border-[#094267] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="vol-locality"
                          className="block font-[family-name:var(--font-readex)] text-xs font-semibold text-[#052942]"
                        >
                          {locale === "ar" ? "المحلية / المنطقة بولاية القضارف" : "Locality / City"}
                        </label>
                        <input
                          id="vol-locality"
                          type="text"
                          value={locality}
                          onChange={(e) => setLocality(e.target.value)}
                          placeholder={locale === "ar" ? "بلدية القضارف، الفاو، القلابات..." : "Gedaref Municipality, Al-Fao..."}
                          className="mt-1.5 w-full rounded-lg border border-[#e2e8f0] bg-[#faf9f6] px-3.5 py-2.5 text-sm text-[#0f172a] focus:border-[#094267] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="vol-track"
                        className="block font-[family-name:var(--font-readex)] text-xs font-semibold text-[#052942]"
                      >
                        {locale === "ar" ? "المسار التطوعي المفضّل *" : "Preferred Volunteer Track *"}
                      </label>
                      <select
                        id="vol-track"
                        value={selectedTrack}
                        onChange={(e) => setSelectedTrack(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-[#e2e8f0] bg-[#faf9f6] px-3.5 py-2.5 text-sm text-[#0f172a] focus:border-[#094267] focus:bg-white focus:outline-none"
                      >
                        {tracks.map((track) => (
                          <option key={track.id} value={track.id}>
                            {t(track.title, locale)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="vol-skills"
                        className="block font-[family-name:var(--font-readex)] text-xs font-semibold text-[#052942]"
                      >
                        {locale === "ar" ? "الخبرات والمهارات ومدى التفرغ *" : "Relevant Skills & Availability *"}
                      </label>
                      <textarea
                        id="vol-skills"
                        required
                        rows={4}
                        value={skills}
                        onChange={(e) => setSkills(e.target.value)}
                        placeholder={
                          locale === "ar"
                            ? "اذكر تخصصك الدراسي أو المهني وخبراتك السابقة في العمل التطوعي..."
                            : "Share your background, prior humanitarian experience, and availability..."
                        }
                        className="mt-1.5 w-full rounded-lg border border-[#e2e8f0] bg-[#faf9f6] px-3.5 py-2.5 text-sm text-[#0f172a] focus:border-[#094267] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <label className="flex items-start gap-3 rounded-xl border border-[#094267]/15 bg-[#faf9f6] p-4 leading-relaxed text-[#052942]">
                      <input
                        type="checkbox"
                        required
                        checked={pledgeAccepted}
                        onChange={(e) => setPledgeAccepted(e.target.checked)}
                        className="mt-1 h-4 w-4 rounded border-[#cbd5e1] accent-[#094267]"
                      />
                      <span className="font-editorial text-[15px]">
                        <ShieldCheck className="me-1 inline h-4 w-4 text-[#de8a10]" strokeWidth={1.75} />
                        {locale === "ar"
                          ? "أتعهد بالالتزام بمبادئ جمعية أيادي بيضاء الخيرية وضوابط صون كرامة المستفيدين وعدم تصوير وجوههم أثناء عمليات التوزيع الميداني."
                          : "I commit to upholding White Hands humanitarian principles and the Beneficiary Dignity & Safeguarding policy, including non-disclosure of beneficiary faces during distributions."}
                      </span>
                    </label>

                    <button
                      type="submit"
                      disabled={submitting || !pledgeAccepted}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#094267] px-5 py-3 font-[family-name:var(--font-readex)] text-sm font-semibold text-white transition-colors hover:bg-[#052942] disabled:opacity-60"
                    >
                      <Send className="h-4 w-4 text-[#de8a10]" strokeWidth={1.75} />
                      <span>
                        {submitting
                          ? t(UI_COPY.common.submitting, locale)
                          : locale === "ar"
                            ? "إرسال طلب التطوع"
                            : "Submit Volunteer Application"}
                      </span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
