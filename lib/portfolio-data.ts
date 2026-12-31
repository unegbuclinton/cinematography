import { createClient } from "@supabase/supabase-js";
import { getSupabaseConfig, isSupabaseConfigured } from "@/lib/supabase/config";
import { resolvePosterUrl } from "@/lib/video";
import {
  revampCraftPrinciples,
  revampProcess,
  revampProfile,
  revampProjects,
  revampServices,
} from "@/data/revamp";

export type AspectRatioOption = "9:16" | "16:9" | "4:3" | "1:1";

export interface PortfolioStill {
  url: string;
  caption: string;
}

export interface PortfolioCredit {
  role: string;
  name: string;
}

export interface PortfolioProject {
  id: string;
  slug: string;
  indexLabel: string;
  title: string;
  client: string;
  category: string;
  year: string;
  duration: string;
  aspectRatio: AspectRatioOption;
  formatLabel: string;
  videoUrl: string;
  posterUrl: string;
  summary: string;
  story: string;
  contribution: string[];
  editFocus: string[];
  credits: PortfolioCredit[];
  stills: PortfolioStill[];
  featured: boolean;
  published: boolean;
  sortOrder: number;
}

export interface SiteSettings {
  name: string;
  role: string;
  location: string;
  availability: string;
  contactEmail: string;
  whatsappNumber: string;
  whatsappMessage: string;
  instagramHandle: string;
  instagramUrl: string;
  youtubeUrl: string;
  vimeoUrl: string;
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  name: revampProfile.name,
  role: revampProfile.role,
  location: revampProfile.location,
  availability: revampProfile.availability,
  contactEmail: revampProfile.contact.email,
  whatsappNumber: "",
  whatsappMessage:
    "Hi Kamsochukwu, I would love to discuss a video project.",
  instagramHandle: revampProfile.contact.instagramHandle,
  instagramUrl: revampProfile.contact.instagramUrl,
  youtubeUrl: "https://youtube.com",
  vimeoUrl: "https://vimeo.com",
};

export const PROJECT_CATEGORY_OPTIONS = [
  "Brand & Business",
  "Creative Edits",
  "Personal Storytelling",
  "Event Videography",
  "Social Media",
];

function formatAspectLabel(ratio: AspectRatioOption): string {
  switch (ratio) {
    case "9:16":
      return "9:16 Vertical";
    case "16:9":
      return "16:9 Widescreen";
    case "4:3":
      return "4:3 Intimate";
    case "1:1":
      return "1:1 Square";
    default:
      return ratio;
  }
}

function getFallbackProjects(): PortfolioProject[] {
  return revampProjects.map((p, idx) => ({
    id: p.id,
    slug: p.slug,
    indexLabel: String(idx + 1).padStart(2, "0"),
    title: p.title,
    client: p.client,
    category: p.category,
    year: p.year,
    duration: p.duration,
    aspectRatio: p.displayRatio,
    formatLabel: formatAspectLabel(p.displayRatio),
    videoUrl: p.videoUrl,
    posterUrl: p.posterUrl,
    summary: p.summary,
    story: p.story,
    contribution: p.contribution,
    editFocus: p.editFocus,
    credits: p.credits,
    stills: p.stills,
    featured: Boolean(p.featuredInHero),
    published: true,
    sortOrder: idx + 1,
  }));
}

interface DbProjectRow {
  id: string;
  slug: string;
  title: string;
  client: string | null;
  category: string | null;
  year: string | null;
  duration: string | null;
  aspect_ratio: string | null;
  video_url: string;
  poster_url: string | null;
  summary: string | null;
  story: string | null;
  contribution: string[] | null;
  edit_focus: string[] | null;
  credits: PortfolioCredit[] | null;
  stills: PortfolioStill[] | null;
  featured: boolean | null;
  published: boolean | null;
  sort_order: number | null;
}

interface DbSettingsRow {
  name: string | null;
  role: string | null;
  location: string | null;
  availability: string | null;
  contact_email: string | null;
  whatsapp_number: string | null;
  whatsapp_message: string | null;
  instagram_handle: string | null;
  instagram_url: string | null;
  youtube_url: string | null;
  vimeo_url: string | null;
}

function normalizeAspect(raw?: string | null): AspectRatioOption {
  if (raw === "9:16" || raw === "16:9" || raw === "4:3" || raw === "1:1") {
    return raw;
  }
  return "9:16";
}

function mapDbProject(row: DbProjectRow, idx: number): PortfolioProject {
  const aspectRatio = normalizeAspect(row.aspect_ratio);
  return {
    id: row.id,
    slug: row.slug,
    indexLabel: String(idx + 1).padStart(2, "0"),
    title: row.title,
    client: row.client || "Independent",
    category: row.category || "Creative Edits",
    year: row.year || String(new Date().getFullYear()),
    duration: row.duration || "",
    aspectRatio,
    formatLabel: formatAspectLabel(aspectRatio),
    videoUrl: row.video_url,
    posterUrl: resolvePosterUrl(row.poster_url || "", row.video_url),
    summary: row.summary || "",
    story: row.story || row.summary || "",
    contribution: Array.isArray(row.contribution) ? row.contribution : [],
    editFocus: Array.isArray(row.edit_focus) ? row.edit_focus : [],
    credits: Array.isArray(row.credits) ? row.credits : [],
    stills: Array.isArray(row.stills) ? row.stills : [],
    featured: Boolean(row.featured),
    published: row.published !== false,
    sortOrder: row.sort_order ?? idx + 1,
  };
}

function createPublicReadClient() {
  const { url, anonKey } = getSupabaseConfig();
  return createClient(url, anonKey, {
    auth: { persistSession: false },
  });
}

export async function getPortfolioData(): Promise<{
  projects: PortfolioProject[];
  settings: SiteSettings;
  source: "supabase" | "local";
}> {
  if (!isSupabaseConfigured()) {
    return {
      projects: getFallbackProjects(),
      settings: DEFAULT_SITE_SETTINGS,
      source: "local",
    };
  }

  try {
    const supabase = createPublicReadClient();
    const [projRes, settingsRes] = await Promise.all([
      supabase
        .from("projects")
        .select("*")
        .eq("published", true)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false }),
      supabase.from("site_settings").select("*").eq("id", 1).maybeSingle(),
    ]);

    const projects =
      !projRes.error && projRes.data && projRes.data.length > 0
        ? (projRes.data as DbProjectRow[]).map(mapDbProject)
        : getFallbackProjects();

    const s = settingsRes.data as DbSettingsRow | null;
    const settings: SiteSettings = s
      ? {
          name: s.name || DEFAULT_SITE_SETTINGS.name,
          role: s.role || DEFAULT_SITE_SETTINGS.role,
          location: s.location || DEFAULT_SITE_SETTINGS.location,
          availability: s.availability || DEFAULT_SITE_SETTINGS.availability,
          contactEmail: s.contact_email || DEFAULT_SITE_SETTINGS.contactEmail,
          whatsappNumber: s.whatsapp_number ?? DEFAULT_SITE_SETTINGS.whatsappNumber,
          whatsappMessage:
            s.whatsapp_message || DEFAULT_SITE_SETTINGS.whatsappMessage,
          instagramHandle:
            s.instagram_handle || DEFAULT_SITE_SETTINGS.instagramHandle,
          instagramUrl: s.instagram_url || DEFAULT_SITE_SETTINGS.instagramUrl,
          youtubeUrl: s.youtube_url || DEFAULT_SITE_SETTINGS.youtubeUrl,
          vimeoUrl: s.vimeo_url || DEFAULT_SITE_SETTINGS.vimeoUrl,
        }
      : DEFAULT_SITE_SETTINGS;

    return {
      projects,
      settings,
      source: projRes.error ? "local" : "supabase",
    };
  } catch {
    return {
      projects: getFallbackProjects(),
      settings: DEFAULT_SITE_SETTINGS,
      source: "local",
    };
  }
}

export async function getProjectBySlugWithNext(slug: string): Promise<{
  project: PortfolioProject | null;
  nextProject: PortfolioProject | null;
  settings: SiteSettings;
}> {
  const { projects, settings } = await getPortfolioData();
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) {
    return { project: null, nextProject: null, settings };
  }
  const nextProject =
    projects.length > 1 ? projects[(idx + 1) % projects.length] : null;
  return {
    project: projects[idx],
    nextProject,
    settings,
  };
}

export { revampCraftPrinciples, revampProcess, revampProfile, revampServices };
