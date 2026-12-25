import type { Locale, LocalizedText, ProjectStatus, SectorId } from "@/types/institutional";

export function t(text: LocalizedText, locale: Locale): string {
  return text[locale];
}

export function formatDate(isoDate: string, locale: Locale): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  if (!y || !m || !d) return isoDate;
  const date = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-SD" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export const SECTOR_LABELS: Record<SectorId, LocalizedText> = {
  relief: {
    ar: "الإغاثة والأمن الغذائي",
    en: "Relief & Food Security",
  },
  healthcare: {
    ar: "الرعاية والتوعية الصحية",
    en: "Healthcare & Awareness",
  },
  education: {
    ar: "التعليم",
    en: "Education",
  },
  empowerment: {
    ar: "التمكين الاجتماعي والاقتصادي",
    en: "Social & Economic Empowerment",
  },
};

export const STATUS_LABELS: Record<ProjectStatus, LocalizedText> = {
  ongoing: {
    ar: "مستمر",
    en: "Ongoing",
  },
  completed: {
    ar: "مكتمل",
    en: "Completed",
  },
  periodic: {
    ar: "موسمي / دوري",
    en: "Periodic",
  },
};

export const UI_COPY = {
  nav: {
    home: { ar: "الرئيسية", en: "Home" },
    aboutGroup: { ar: "من نحن", en: "About" },
    about: { ar: "من نحن والحوكمة", en: "About & Governance" },
    partners: { ar: "الشركاء", en: "Partners" },
    workGroup: { ar: "البرامج والمشاريع", en: "Work" },
    programs: { ar: "برامجنا", en: "Programs" },
    projects: { ar: "المشاريع", en: "Projects" },
    impact: { ar: "الأثر والتقارير", en: "Impact" },
    mediaGroup: { ar: "المركز الإعلامي", en: "Media" },
    news: { ar: "الأخبار والقصص", en: "News & Dispatches" },
    gallery: { ar: "معرض الصور", en: "Photo Gallery" },
    contactGroup: { ar: "تواصل معنا", en: "Contact" },
    contact: { ar: "اتصل بنا", en: "Contact Us" },
    volunteer: { ar: "التطوع", en: "Volunteer" },
    support: { ar: "ادعمنا", en: "Support Us" },
    more: { ar: "المزيد", en: "More" },
    switchLang: { ar: "English", en: "العربية" },
    switchLangLabel: {
      ar: "التبديل إلى اللغة الإنجليزية",
      en: "Switch to Arabic",
    },
    closeMenu: { ar: "إغلاق القائمة", en: "Close menu" },
  },
  common: {
    readMore: { ar: "قراءة التفاصيل", en: "Read details" },
    viewProject: { ar: "استعراض المشروع", en: "View project" },
    viewAllProjects: { ar: "استعراض كافة المشاريع (14)", en: "Explore all 14 projects" },
    viewAllNews: { ar: "جميع الأخبار والبيانات", en: "All dispatches" },
    viewAllPartners: { ar: "استعراض سجل الشراكات", en: "View partnership registry" },
    downloadProfile: {
      ar: "تحميل الملف التعريفي المؤسسي 2027",
      en: "Download Institutional Profile 2027",
    },
    downloadPdfShort: { ar: "تحميل الملف (PDF)", en: "Download PDF" },
    supportWork: { ar: "ادعم عملنا الميداني", en: "Support Our Fieldwork" },
    joinVolunteer: { ar: "انضم كمتطوع", en: "Join as a Volunteer" },
    copyLink: { ar: "نسخ الرابط", en: "Copy Link" },
    linkCopied: { ar: "تم نسخ الرابط بنجاح", en: "Link copied to clipboard" },
    shareWhatsapp: { ar: "مشاركة عبر واتساب", en: "Share via WhatsApp" },
    copyAccount: { ar: "نسخ رقم الحساب", en: "Copy Account Number" },
    accountCopied: {
      ar: "تم نسخ رقم الحساب بنجاح",
      en: "Account number copied",
    },
    allSectors: { ar: "جميع القطاعات", en: "All Sectors" },
    allStatuses: { ar: "جميع الحالات", en: "All Statuses" },
    projectsCount: { ar: "مشروعاً", en: "Projects" },
    previousProject: { ar: "المشروع السابق", en: "Previous Project" },
    nextProject: { ar: "المشروع التالي", en: "Next Project" },
    backToProjects: { ar: "العودة إلى سجل المشاريع", en: "Back to Projects Registry" },
    backToNews: { ar: "العودة إلى المركز الإعلامي", en: "Back to News & Dispatches" },
    locationLabel: { ar: "نطاق التنفيذ", en: "Location" },
    timelineLabel: { ar: "الفترة الزمنية", en: "Timeline" },
    partnerLabel: { ar: "جهة التنفيذ والشراكة", en: "Implementation & Partner" },
    targetGroupLabel: { ar: "الفئة المستهدفة", en: "Target Group" },
    sectorLabel: { ar: "القطاع", en: "Sector" },
    statusLabel: { ar: "حالة المشروع", en: "Status" },
    objectivesHeading: { ar: "الأهداف والمخرجات الميدانية", en: "Objectives & Field Deliverables" },
    accountNumber: { ar: "رقم الحساب", en: "Account Number" },
    accountHolder: { ar: "اسم صاحب الحساب", en: "Account Holder" },
    sendReceiptWhatsapp: {
      ar: "إرسال إشعار التحويل عبر واتساب",
      en: "Send Transfer Receipt via WhatsApp",
    },
    submit: { ar: "إرسال الطلب", en: "Submit Request" },
    submitting: { ar: "جاري الإرسال...", en: "Submitting..." },
    referenceNumber: { ar: "الرقم المرجعي", en: "Reference Number" },
  },
  footer: {
    description: {
      ar: "منظمة طوعية وطنية مسجلة رسمياً لدى مفوضية العون الإنساني بولاية القضارف (يناير 2021)، تعمل في الإغاثة والأمن الغذائي، التوعية الصحية، التعليم، والتمكين الاقتصادي منذ عام 2018.",
      en: "A registered national humanitarian NGO licensed by the Humanitarian Aid Commission in Gedaref State (January 2021), delivering Relief & Food Security, Healthcare Awareness, Education, and Economic Empowerment since 2018.",
    },
    colOrganization: { ar: "المؤسسة والحوكمة", en: "Institution" },
    colWork: { ar: "البرامج والأثر", en: "Programs & Impact" },
    colEngage: { ar: "التواصل والمساهمة", en: "Engagement" },
    rights: {
      ar: "جميع الحقوق محفوظة لجمعية أيادي بيضاء الخيرية — ولاية القضارف، السودان.",
      en: "All rights reserved to White Hands Charity Association — Gedaref State, Sudan.",
    },
    safeguardingNote: {
      ar: "نلتزم بصون كرامة المستفيدين وخصوصيتهم في كافة عمليات التوثيق والتوزيع الميداني.",
      en: "Committed to beneficiary dignity, privacy, and Do-No-Harm field documentation.",
    },
  },
} as const;
