export type Locale = "ar" | "en";

export type SectorId = "relief" | "healthcare" | "education" | "empowerment";

export type DbSectorId = "relief" | "health" | "education" | "empowerment";

export type ProjectStatus = "ongoing" | "completed" | "periodic";

export type SubmissionKind = "volunteer" | "contact" | "partnership" | "feedback";

export type SubmissionStatus = "new" | "reviewing" | "contacted" | "archived";

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface LocalizedList {
  ar: string[];
  en: string[];
}

export interface ImpactMetric {
  id: string;
  value: string;
  numericValue: number;
  suffix: string;
  label: LocalizedText;
  detail: LocalizedText;
}

export interface HeroContent {
  locationBadge: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  photoCaption: LocalizedText;
  imageUrl: string;
}

export interface IntroContent {
  eyebrow: LocalizedText;
  title: LocalizedText;
  lead: LocalizedText;
  body: LocalizedText;
  vision: LocalizedText;
  mission: LocalizedText;
}

export interface SiteSettingsBundle {
  hero: HeroContent;
  intro: IntroContent;
  stats: ImpactMetric[];
  profilePdfUrl: string;
  governanceLayout: GovernanceLayout;
  governanceCharterUrl: string;
  accountabilityMechanisms: GovernanceItem[];
}

export interface ProgramSector {
  id: SectorId;
  code: string;
  title: LocalizedText;
  shortTitle: LocalizedText;
  summary: LocalizedText;
  interventions: LocalizedList;
  projectCount: number;
}

export interface ProjectRecord {
  id: string;
  slug: string;
  sector: SectorId;
  status: ProjectStatus;
  timeline: LocalizedText;
  yearSort: number;
  title: LocalizedText;
  summary: LocalizedText;
  objectives: LocalizedList;
  targetGroup: LocalizedText;
  partner: LocalizedText;
  location: LocalizedText;
  image?: string;
  featured?: boolean;
  isPublished?: boolean;
  sortOrder?: number;
}

export interface NewsArticle {
  id: string;
  slug: string;
  date: string; // ISO YYYY-MM-DD
  category: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  body: LocalizedList; // Paragraphs
  image?: string;
  isPublished?: boolean;
}

export interface PartnerRecord {
  id: string;
  name: LocalizedText;
  type: LocalizedText;
  year: string;
  scope: LocalizedText;
  description: LocalizedText;
  logoUrl?: string;
  isGovernment?: boolean;
  sortOrder?: number;
}

export type ChannelKind =
  | "phone"
  | "whatsapp"
  | "email"
  | "hours"
  | "facebook"
  | "linkedin";

export interface ContactChannel {
  id: string;
  kind: ChannelKind;
  label: LocalizedText;
  description: LocalizedText;
  displayValue: LocalizedText;
  href?: string;
  external?: boolean;
  sortOrder?: number;
}

export interface BankAccount {
  id: string;
  bankName: LocalizedText;
  channelBadge: LocalizedText;
  accountNumber: string;
  holderName: LocalizedText;
  accountType: LocalizedText;
  note: LocalizedText;
  iban?: string;
  swift?: string;
  sortOrder?: number;
}

export type GovernanceLayout = "tree" | "grid" | "compact";

export type GovernanceTier = "executive" | "department" | "unit";

export interface GovernanceItem {
  id: string;
  index: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface GovernanceUnit {
  id: string;
  parentId: string | null;
  tier: GovernanceTier;
  title: LocalizedText;
  description: LocalizedText;
  responsibilities: LocalizedList;
  headName?: LocalizedText;
  headTitle?: LocalizedText;
  headPhotoUrl?: string;
  sortOrder: number;
  isActive: boolean;
}

export interface GovernanceBundle {
  layout: GovernanceLayout;
  charterUrl: string;
  units: GovernanceUnit[];
  accountability: GovernanceItem[];
}

export interface InstitutionalMilestone {
  id: string;
  year: LocalizedText;
  phase: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  highlight?: LocalizedText;
}

export interface VolunteerTrack {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  commitment: LocalizedText;
}

export interface GalleryItem {
  id: string;
  sector: SectorId | "community";
  title: LocalizedText;
  caption: LocalizedText;
  location: LocalizedText;
  year: string;
  src: string;
  width: number;
  height: number;
  sortOrder?: number;
}

export interface InstitutionalSubmissionPayload {
  type: SubmissionKind;
  fullName: string;
  email?: string;
  phone: string;
  organization?: string;
  topic?: string;
  track?: string;
  locality?: string;
  message: string;
  locale: Locale;
  website_url?: string; // Silent honeypot field
}

export interface SubmissionRecord {
  id: string;
  kind: SubmissionKind;
  status: SubmissionStatus;
  payload: Record<string, unknown>;
  admin_notes: string;
  created_at: string;
  updated_at: string;
}
