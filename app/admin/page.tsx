import React from "react";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  isAllowedAdminEmail,
  isSupabaseConfigured,
} from "@/lib/supabase/config";
import {
  AspectRatioOption,
  DEFAULT_SITE_SETTINGS,
  PortfolioProject,
  SiteSettings,
} from "@/lib/portfolio-data";
import { resolvePosterUrl } from "@/lib/video";
import AdminDashboardClient from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Backoffice",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  if (!isSupabaseConfigured()) {
    redirect("/admin/login");
  }

  const supabase = createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || !isAllowedAdminEmail(user.email)) {
    redirect("/admin/login");
  }

  const [projRes, settingsRes] = await Promise.all([
    supabase
      .from("projects")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false }),
    supabase.from("site_settings").select("*").eq("id", 1).maybeSingle(),
  ]);

  const projects: PortfolioProject[] = (projRes.data || []).map((row, idx) => {
    const aspect = (
      ["9:16", "16:9", "4:3", "1:1"].includes(row.aspect_ratio)
        ? row.aspect_ratio
        : "9:16"
    ) as AspectRatioOption;
    return {
      id: row.id,
      slug: row.slug,
      indexLabel: String(idx + 1).padStart(2, "0"),
      title: row.title,
      client: row.client || "",
      category: row.category || "Creative Edits",
      year: row.year || "",
      duration: row.duration || "",
      aspectRatio: aspect,
      formatLabel: aspect,
      videoUrl: row.video_url,
      posterUrl: resolvePosterUrl(row.poster_url || "", row.video_url),
      summary: row.summary || "",
      story: row.story || "",
      contribution: Array.isArray(row.contribution) ? row.contribution : [],
      editFocus: Array.isArray(row.edit_focus) ? row.edit_focus : [],
      credits: Array.isArray(row.credits) ? row.credits : [],
      stills: Array.isArray(row.stills) ? row.stills : [],
      featured: Boolean(row.featured),
      published: row.published !== false,
      sortOrder: row.sort_order ?? idx + 1,
    };
  });

  const s = settingsRes.data;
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
        instagramUrl: s.instagram_url ?? DEFAULT_SITE_SETTINGS.instagramUrl,
        youtubeUrl: s.youtube_url ?? DEFAULT_SITE_SETTINGS.youtubeUrl,
        tiktokUrl: s.tiktok_url ?? DEFAULT_SITE_SETTINGS.tiktokUrl,
      }
    : DEFAULT_SITE_SETTINGS;

  return (
    <AdminDashboardClient
      adminEmail={user.email || "Admin"}
      initialProjects={projects}
      initialSettings={settings}
    />
  );
}
