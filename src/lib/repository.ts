/**
 * Institutional Data Repository — Phase 2 (Supabase + Graceful Phase 1 Fallback)
 *
 * - When `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are configured,
 *   async fetchers retrieve live published data from Supabase PostgreSQL & Storage.
 * - If environment variables are not configured yet, a query fails, or a table is empty,
 *   every fetcher gracefully falls back to the verified Phase 1 institutional dataset
 *   in `src/data/institutional-data.ts` so `npm run build` and local previews never crash.
 */

import {
  ACCOUNTABILITY_MECHANISMS,
  ADMINISTRATIVE_UNITS,
  BANK_ACCOUNTS,
  CONTACT_CHANNELS,
  COOPERATION_TRACKS,
  CORE_PRINCIPLES,
  GALLERY_ITEMS,
  GOVERNANCE_UNITS,
  HERO_CONTENT,
  IMPACT_STATS,
  INSTITUTIONAL_MILESTONES,
  INTRO_CONTENT,
  NEWS_ARTICLES,
  OPERATIONAL_PILLARS,
  ORGANIZATION_META,
  PARTNERS,
  PROGRAM_SECTORS,
  PROJECTS,
  VOLUNTEER_TRACKS,
} from "@/data/institutional-data";
import { createPublicSupabaseClient } from "@/lib/supabase/public";
import type {
  BankAccount,
  ChannelKind,
  ContactChannel,
  GalleryItem,
  GovernanceBundle,
  GovernanceItem,
  GovernanceLayout,
  GovernanceTier,
  GovernanceUnit,
  HeroContent,
  ImpactMetric,
  InstitutionalMilestone,
  InstitutionalSubmissionPayload,
  IntroContent,
  NewsArticle,
  PartnerRecord,
  ProgramSector,
  ProjectRecord,
  ProjectStatus,
  SectorId,
  SiteSettingsBundle,
  VolunteerTrack,
} from "@/types/institutional";

// ----------------------------------------------------------------------------
// MAPPERS (Supabase snake_case rows <-> Institutional TypeScript Models)
// ----------------------------------------------------------------------------

function mapDbSectorToUi(sector: string | null | undefined): SectorId {
  if (sector === "health" || sector === "healthcare") return "healthcare";
  if (sector === "education") return "education";
  if (sector === "empowerment") return "empowerment";
  return "relief";
}

function mapDbStatusToUi(status: string | null | undefined): ProjectStatus {
  if (status === "ongoing" || status === "completed" || status === "periodic") {
    return status;
  }
  return "completed";
}

function parseParagraphs(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map((item) => String(item)).filter((line) => line.trim().length > 0);
  }
  if (typeof value === "string") {
    return value
      .split(/\n{2,}|\r\n\r\n/)
      .map((line) => line.trim())
      .filter(Boolean);
  }
  return [];
}

function mapChannelHref(kind: ChannelKind, value: string, existingHref?: string | null): {
  href?: string;
  external?: boolean;
} {
  if (existingHref) {
    return {
      href: existingHref,
      external: existingHref.startsWith("http"),
    };
  }
  const clean = value.trim();
  if (!clean) return {};
  if (kind === "phone") {
    return { href: `tel:${clean.replace(/\s+/g, "")}`, external: false };
  }
  if (kind === "whatsapp") {
    const digits = clean.replace(/[^\d]/g, "");
    return { href: `https://wa.me/${digits}`, external: true };
  }
  if (kind === "email") {
    return { href: `mailto:${clean}`, external: false };
  }
  if (kind === "facebook" || kind === "linkedin") {
    const url = clean.startsWith("http") ? clean : `https://${clean}`;
    return { href: url, external: true };
  }
  return {};
}

// ----------------------------------------------------------------------------
// STATIC FALLBACK GETTERS (sync)
// ----------------------------------------------------------------------------

export function getOrganizationMeta() {
  return ORGANIZATION_META;
}

export function getHeroContent(): HeroContent {
  return {
    ...HERO_CONTENT,
    imageUrl: ORGANIZATION_META.heroImageUrl,
  };
}

export function getIntroContent(): IntroContent {
  return INTRO_CONTENT;
}

export function getImpactStats(): ImpactMetric[] {
  return IMPACT_STATS;
}

function mapDbGovernanceLayout(value: unknown): GovernanceLayout {
  if (value === "tree" || value === "grid" || value === "compact") {
    return value;
  }
  return "tree";
}

function mapDbGovernanceTier(value: unknown): GovernanceTier {
  if (value === "executive" || value === "department" || value === "unit") {
    return value;
  }
  return "department";
}

function parseAccountabilityMechanisms(value: unknown): GovernanceItem[] {
  if (!Array.isArray(value) || value.length === 0) {
    return ACCOUNTABILITY_MECHANISMS;
  }
  const parsed: GovernanceItem[] = [];
  for (let i = 0; i < value.length; i++) {
    const raw = value[i] as Record<string, unknown> | null;
    if (!raw || typeof raw !== "object") continue;
    const titleObj = raw.title as Record<string, unknown> | undefined;
    const descObj = raw.description as Record<string, unknown> | undefined;
    const titleAr = String(titleObj?.ar ?? raw.title_ar ?? "").trim();
    const titleEn = String(titleObj?.en ?? raw.title_en ?? titleAr).trim();
    const descAr = String(descObj?.ar ?? raw.description_ar ?? "").trim();
    const descEn = String(descObj?.en ?? raw.description_en ?? descAr).trim();
    if (!titleAr && !titleEn) continue;
    parsed.push({
      id: String(raw.id || `acc-${i + 1}`),
      index: String(raw.index || String(i + 1).padStart(2, "0")),
      title: { ar: titleAr || titleEn, en: titleEn || titleAr },
      description: { ar: descAr || descEn, en: descEn || descAr },
    });
  }
  return parsed.length > 0 ? parsed : ACCOUNTABILITY_MECHANISMS;
}

export function getDefaultSiteSettings(): SiteSettingsBundle {
  return {
    hero: getHeroContent(),
    intro: getIntroContent(),
    stats: getImpactStats(),
    profilePdfUrl: ORGANIZATION_META.profilePdfUrl,
    governanceLayout: "tree",
    governanceCharterUrl: "",
    accountabilityMechanisms: ACCOUNTABILITY_MECHANISMS,
  };
}

export function getGovernanceUnits(): GovernanceUnit[] {
  return GOVERNANCE_UNITS;
}

export function getDefaultGovernanceBundle(): GovernanceBundle {
  return {
    layout: "tree",
    charterUrl: "",
    units: GOVERNANCE_UNITS,
    accountability: ACCOUNTABILITY_MECHANISMS,
  };
}

export function getInstitutionalMilestones(): InstitutionalMilestone[] {
  return INSTITUTIONAL_MILESTONES;
}

export function getGovernanceData(): {
  pillars: GovernanceItem[];
  principles: GovernanceItem[];
  units: GovernanceItem[];
  accountability: GovernanceItem[];
} {
  return {
    pillars: OPERATIONAL_PILLARS,
    principles: CORE_PRINCIPLES,
    units: ADMINISTRATIVE_UNITS,
    accountability: ACCOUNTABILITY_MECHANISMS,
  };
}

export function getProgramSectors(): ProgramSector[] {
  return PROGRAM_SECTORS;
}

export function getSectorById(id: SectorId): ProgramSector | undefined {
  return PROGRAM_SECTORS.find((sector) => sector.id === id);
}

export function getProjects(filters?: {
  sector?: SectorId | "all";
  status?: ProjectStatus | "all";
}): ProjectRecord[] {
  return PROJECTS.filter((project) => {
    if (filters?.sector && filters.sector !== "all" && project.sector !== filters.sector) {
      return false;
    }
    if (filters?.status && filters.status !== "all" && project.status !== filters.status) {
      return false;
    }
    return true;
  });
}

export function getFeaturedProjects(): ProjectRecord[] {
  return PROJECTS.filter((project) => project.featured).slice(0, 6);
}

export function getProjectBySlug(slug: string): ProjectRecord | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getAdjacentProjects(
  slug: string,
  list: ProjectRecord[] = PROJECTS
): {
  previous: ProjectRecord | null;
  next: ProjectRecord | null;
} {
  const index = list.findIndex((project) => project.slug === slug);
  if (index === -1) return { previous: null, next: null };
  return {
    previous: index > 0 ? list[index - 1] : null,
    next: index < list.length - 1 ? list[index + 1] : null,
  };
}

export function getNewsArticles(): NewsArticle[] {
  return NEWS_ARTICLES;
}

export function getNewsArticleBySlug(slug: string): NewsArticle | undefined {
  return NEWS_ARTICLES.find((article) => article.slug === slug);
}

export function getPartners(): PartnerRecord[] {
  return PARTNERS;
}

export function getContactChannels(): ContactChannel[] {
  return CONTACT_CHANNELS;
}

export function getBankAccounts(): BankAccount[] {
  return BANK_ACCOUNTS;
}

export function getCooperationTracks(): GovernanceItem[] {
  return COOPERATION_TRACKS;
}

export function getVolunteerTracks(): VolunteerTrack[] {
  return VOLUNTEER_TRACKS;
}

export function getGalleryItems(): GalleryItem[] {
  return GALLERY_ITEMS;
}

// ----------------------------------------------------------------------------
// LIVE ASYNC SUPABASE FETCHERS (with automatic Phase 1 fallback)
// ----------------------------------------------------------------------------

export async function fetchSiteSettings(): Promise<SiteSettingsBundle> {
  const fallback = getDefaultSiteSettings();
  const supabase = createPublicSupabaseClient();
  if (!supabase) return fallback;

  try {
    const { data, error } = await supabase
      .from("site_settings")
      .select("*")
      .eq("id", "main")
      .maybeSingle();

    if (error || !data) return fallback;

    const rawStats = Array.isArray(data.stats) && data.stats.length > 0
      ? (data.stats as ImpactMetric[])
      : fallback.stats;

    return {
      hero: {
        locationBadge: {
          ar: data.hero_badge_ar || fallback.hero.locationBadge.ar,
          en: data.hero_badge_en || fallback.hero.locationBadge.en,
        },
        title: {
          ar: data.hero_title_ar || fallback.hero.title.ar,
          en: data.hero_title_en || fallback.hero.title.en,
        },
        subtitle: {
          ar: data.hero_subtitle_ar || fallback.hero.subtitle.ar,
          en: data.hero_subtitle_en || fallback.hero.subtitle.en,
        },
        photoCaption: {
          ar: data.hero_caption_ar || fallback.hero.photoCaption.ar,
          en: data.hero_caption_en || fallback.hero.photoCaption.en,
        },
        imageUrl: data.hero_image_url || fallback.hero.imageUrl,
      },
      intro: {
        eyebrow: {
          ar: data.intro_eyebrow_ar || fallback.intro.eyebrow.ar,
          en: data.intro_eyebrow_en || fallback.intro.eyebrow.en,
        },
        title: {
          ar: data.intro_title_ar || fallback.intro.title.ar,
          en: data.intro_title_en || fallback.intro.title.en,
        },
        lead: {
          ar: data.intro_lead_ar || fallback.intro.lead.ar,
          en: data.intro_lead_en || fallback.intro.lead.en,
        },
        body: {
          ar: data.intro_body_ar || fallback.intro.body.ar,
          en: data.intro_body_en || fallback.intro.body.en,
        },
        vision: {
          ar: data.vision_ar || fallback.intro.vision.ar,
          en: data.vision_en || fallback.intro.vision.en,
        },
        mission: {
          ar: data.mission_ar || fallback.intro.mission.ar,
          en: data.mission_en || fallback.intro.mission.en,
        },
      },
      stats: rawStats,
      profilePdfUrl: data.profile_pdf_url || fallback.profilePdfUrl,
      governanceLayout: mapDbGovernanceLayout(data.governance_layout),
      governanceCharterUrl: String(data.governance_charter_url || ""),
      accountabilityMechanisms: parseAccountabilityMechanisms(
        data.accountability_mechanisms
      ),
    };
  } catch {
    return fallback;
  }
}

export async function fetchGovernanceData(): Promise<GovernanceBundle> {
  const fallback = getDefaultGovernanceBundle();
  const supabase = createPublicSupabaseClient();
  if (!supabase) return fallback;

  try {
    const [settingsRes, unitsRes] = await Promise.all([
      supabase
        .from("site_settings")
        .select("governance_layout, governance_charter_url, accountability_mechanisms")
        .eq("id", "main")
        .maybeSingle(),
      supabase
        .from("governance_units")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: true }),
    ]);

    const layout = settingsRes.error || !settingsRes.data
      ? fallback.layout
      : mapDbGovernanceLayout(settingsRes.data.governance_layout);

    const charterUrl = settingsRes.error || !settingsRes.data
      ? fallback.charterUrl
      : String(settingsRes.data.governance_charter_url || "");

    const accountability = settingsRes.error || !settingsRes.data
      ? fallback.accountability
      : parseAccountabilityMechanisms(settingsRes.data.accountability_mechanisms);

    let units: GovernanceUnit[] = fallback.units;
    if (!unitsRes.error && Array.isArray(unitsRes.data) && unitsRes.data.length > 0) {
      units = unitsRes.data.map((row) => ({
        id: String(row.id),
        parentId: row.parent_id ? String(row.parent_id) : null,
        tier: mapDbGovernanceTier(row.tier),
        title: {
          ar: String(row.title_ar || ""),
          en: String(row.title_en || row.title_ar || ""),
        },
        description: {
          ar: String(row.description_ar || ""),
          en: String(row.description_en || row.description_ar || ""),
        },
        responsibilities: {
          ar: Array.isArray(row.responsibilities_ar)
            ? row.responsibilities_ar.map(String).filter(Boolean)
            : [],
          en: Array.isArray(row.responsibilities_en)
            ? row.responsibilities_en.map(String).filter(Boolean)
            : [],
        },
        headName:
          row.head_name_ar || row.head_name_en
            ? {
                ar: String(row.head_name_ar || row.head_name_en || ""),
                en: String(row.head_name_en || row.head_name_ar || ""),
              }
            : undefined,
        headTitle:
          row.head_title_ar || row.head_title_en
            ? {
                ar: String(row.head_title_ar || row.head_title_en || ""),
                en: String(row.head_title_en || row.head_title_ar || ""),
              }
            : undefined,
        headPhotoUrl: row.head_photo_url ? String(row.head_photo_url) : undefined,
        sortOrder: Number(row.sort_order) || 0,
        isActive: Boolean(row.is_active),
      }));
    }

    return {
      layout,
      charterUrl,
      units,
      accountability,
    };
  } catch {
    return fallback;
  }
}

export async function fetchProjects(): Promise<ProjectRecord[]> {
  const supabase = createPublicSupabaseClient();
  if (!supabase) return PROJECTS;

  try {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("is_published", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) return PROJECTS;

    return data.map((row) => ({
      id: String(row.id),
      slug: String(row.slug),
      sector: mapDbSectorToUi(row.sector),
      status: mapDbStatusToUi(row.status),
      timeline: {
        ar: row.timeline_ar || "",
        en: row.timeline_en || row.timeline_ar || "",
      },
      yearSort: Number(row.year_sort) || 2024,
      title: {
        ar: row.title_ar || "",
        en: row.title_en || row.title_ar || "",
      },
      summary: {
        ar: row.summary_ar || "",
        en: row.summary_en || row.summary_ar || "",
      },
      objectives: {
        ar: Array.isArray(row.objectives_ar) ? row.objectives_ar : [],
        en: Array.isArray(row.objectives_en) ? row.objectives_en : [],
      },
      targetGroup: {
        ar: row.target_ar || "",
        en: row.target_en || row.target_ar || "",
      },
      partner: {
        ar: row.partner_ar || "",
        en: row.partner_en || row.partner_ar || "",
      },
      location: {
        ar: row.location_ar || "",
        en: row.location_en || row.location_ar || "",
      },
      image: row.cover_image_url || undefined,
      featured: Boolean(row.featured),
      isPublished: Boolean(row.is_published),
      sortOrder: Number(row.sort_order) || 0,
    }));
  } catch {
    return PROJECTS;
  }
}

export async function fetchProjectBySlug(slug: string): Promise<ProjectRecord | undefined> {
  const all = await fetchProjects();
  return all.find((project) => project.slug === slug);
}

export async function fetchProgramSectorsWithCounts(
  projects?: ProjectRecord[]
): Promise<ProgramSector[]> {
  const list = projects ?? (await fetchProjects());
  return PROGRAM_SECTORS.map((sector) => ({
    ...sector,
    projectCount: list.filter((p) => p.sector === sector.id).length || sector.projectCount,
  }));
}

export async function fetchNewsArticles(): Promise<NewsArticle[]> {
  const supabase = createPublicSupabaseClient();
  if (!supabase) return NEWS_ARTICLES;

  try {
    const { data, error } = await supabase
      .from("news")
      .select("*")
      .eq("is_published", true)
      .order("date", { ascending: false })
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) return NEWS_ARTICLES;

    return data.map((row) => ({
      id: String(row.id),
      slug: String(row.slug),
      date: String(row.date || "").slice(0, 10),
      category: {
        ar: row.category_ar || "بيان رسمي موثق",
        en: row.category_en || "Verified Press Dispatch",
      },
      title: {
        ar: row.title_ar || "",
        en: row.title_en || row.title_ar || "",
      },
      excerpt: {
        ar: row.excerpt_ar || "",
        en: row.excerpt_en || row.excerpt_ar || "",
      },
      body: {
        ar: parseParagraphs(row.body_ar),
        en: parseParagraphs(row.body_en),
      },
      image: row.cover_image_url || undefined,
      isPublished: Boolean(row.is_published),
    }));
  } catch {
    return NEWS_ARTICLES;
  }
}

export async function fetchNewsArticleBySlug(slug: string): Promise<NewsArticle | undefined> {
  const all = await fetchNewsArticles();
  return all.find((article) => article.slug === slug);
}

export async function fetchPartners(): Promise<PartnerRecord[]> {
  const supabase = createPublicSupabaseClient();
  if (!supabase) return PARTNERS;

  try {
    const { data, error } = await supabase
      .from("partners")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });

    if (error || !data || data.length === 0) return PARTNERS;

    return data.map((row) => ({
      id: String(row.id),
      name: {
        ar: row.name_ar || "",
        en: row.name_en || row.name_ar || "",
      },
      type: {
        ar: row.type_ar || "",
        en: row.type_en || row.type_ar || "",
      },
      year: String(row.year || ""),
      scope: {
        ar: row.scope_ar || row.desc_ar || "",
        en: row.scope_en || row.desc_en || "",
      },
      description: {
        ar: row.desc_ar || "",
        en: row.desc_en || row.desc_ar || "",
      },
      logoUrl: row.logo_url || undefined,
      isGovernment: Boolean(row.is_government),
      sortOrder: Number(row.sort_order) || 0,
    }));
  } catch {
    return PARTNERS;
  }
}

export async function fetchContactChannels(): Promise<ContactChannel[]> {
  const supabase = createPublicSupabaseClient();
  if (!supabase) return CONTACT_CHANNELS;

  try {
    const { data, error } = await supabase
      .from("channels")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) return CONTACT_CHANNELS;

    return data.map((row) => {
      const kind = (row.kind as ChannelKind) || "phone";
      const val = String(row.value || "");
      const linkInfo = mapChannelHref(kind, val, row.href);
      return {
        id: String(row.id),
        kind,
        label: {
          ar: row.label_ar || "",
          en: row.label_en || row.label_ar || "",
        },
        description: {
          ar: row.text_ar || "",
          en: row.text_en || row.text_ar || "",
        },
        displayValue: {
          ar: val,
          en: val,
        },
        href: linkInfo.href,
        external: typeof row.is_external === "boolean" ? row.is_external : linkInfo.external,
        sortOrder: Number(row.sort_order) || 0,
      };
    });
  } catch {
    return CONTACT_CHANNELS;
  }
}

export async function fetchBankAccounts(): Promise<BankAccount[]> {
  const supabase = createPublicSupabaseClient();
  if (!supabase) return BANK_ACCOUNTS;

  try {
    const { data, error } = await supabase
      .from("banks")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) return BANK_ACCOUNTS;

    return data.map((row) => ({
      id: String(row.id),
      bankName: {
        ar: row.bank_ar || "",
        en: row.bank_en || row.bank_ar || "",
      },
      channelBadge: {
        ar: row.badge_ar || row.type_ar || "مصرفي",
        en: row.badge_en || row.type_en || "Bank",
      },
      accountNumber: String(row.account || ""),
      holderName: {
        ar: row.holder_ar || "",
        en: row.holder_en || row.holder_ar || "",
      },
      accountType: {
        ar: row.type_ar || "",
        en: row.type_en || row.type_ar || "",
      },
      note: {
        ar: row.note_ar || "",
        en: row.note_en || row.note_ar || "",
      },
      iban: row.iban || undefined,
      swift: row.swift || undefined,
      sortOrder: Number(row.sort_order) || 0,
    }));
  } catch {
    return BANK_ACCOUNTS;
  }
}

export async function fetchGalleryItems(): Promise<GalleryItem[]> {
  const supabase = createPublicSupabaseClient();
  if (!supabase) return GALLERY_ITEMS;

  try {
    const { data, error } = await supabase
      .from("gallery")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) return GALLERY_ITEMS;

    return data.map((row) => ({
      id: String(row.id),
      sector: row.sector === "community" ? "community" : mapDbSectorToUi(row.sector),
      title: {
        ar: row.title_ar || "",
        en: row.title_en || row.title_ar || "",
      },
      caption: {
        ar: row.caption_ar || row.title_ar || "",
        en: row.caption_en || row.title_en || "",
      },
      location: {
        ar: row.location_ar || "ولاية القضارف",
        en: row.location_en || "Gedaref State",
      },
      year: String(row.year || new Date().getFullYear()),
      src: String(row.image_url || "/media/hero.jpg"),
      width: 1200,
      height: 900,
      sortOrder: Number(row.sort_order) || 0,
    }));
  } catch {
    return GALLERY_ITEMS;
  }
}

// ----------------------------------------------------------------------------
// PUBLIC FORM SUBMISSION (POST /api/submissions)
// ----------------------------------------------------------------------------

export async function submitInstitutionalForm(
  payload: InstitutionalSubmissionPayload
): Promise<{ ok: true; referenceId: string }> {
  const response = await fetch("/api/submissions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = (await response.json().catch(() => ({}))) as {
    ok?: boolean;
    referenceId?: string;
    error?: string;
  };

  if (!response.ok || !data.ok || !data.referenceId) {
    throw new Error(
      data.error ||
        (payload.locale === "ar"
          ? "تعذر إرسال الطلب حالياً. يرجى المحاولة مجدداً."
          : "Unable to submit your request right now. Please try again.")
    );
  }

  return {
    ok: true,
    referenceId: data.referenceId,
  };
}
