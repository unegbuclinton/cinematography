"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Check,
  Eye,
  EyeOff,
  Film,
  ImagePlus,
  LogOut,
  Pencil,
  Plus,
  Settings,
  Star,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import {
  AspectRatioOption,
  PortfolioProject,
  PROJECT_CATEGORY_OPTIONS,
  SiteSettings,
} from "@/lib/portfolio-data";
import {
  buildWhatsAppUrl,
  parseVideoUrl,
  resolvePosterUrl,
  slugifyTitle,
} from "@/lib/video";
import MediaImage from "@/components/revamp/MediaImage";

interface AdminDashboardClientProps {
  adminEmail: string;
  initialProjects: PortfolioProject[];
  initialSettings: SiteSettings;
}

interface ProjectFormState {
  id?: string;
  title: string;
  slug: string;
  client: string;
  category: string;
  year: string;
  duration: string;
  aspectRatio: AspectRatioOption;
  videoUrl: string;
  posterUrl: string;
  summary: string;
  story: string;
  contributionText: string;
  editFocusText: string;
  featured: boolean;
  published: boolean;
  sortOrder: number;
}

const emptyForm = (nextOrder: number): ProjectFormState => ({
  title: "",
  slug: "",
  client: "",
  category: PROJECT_CATEGORY_OPTIONS[0],
  year: String(new Date().getFullYear()),
  duration: "",
  aspectRatio: "9:16",
  videoUrl: "",
  posterUrl: "",
  summary: "",
  story: "",
  contributionText: "Video Editing, Visual Pacing",
  editFocusText: "",
  featured: false,
  published: true,
  sortOrder: nextOrder,
});

function projectToForm(p: PortfolioProject): ProjectFormState {
  return {
    id: p.id,
    title: p.title,
    slug: p.slug,
    client: p.client,
    category: p.category,
    year: p.year,
    duration: p.duration,
    aspectRatio: p.aspectRatio,
    videoUrl: p.videoUrl,
    posterUrl: p.posterUrl,
    summary: p.summary,
    story: p.story,
    contributionText: p.contribution.join(", "),
    editFocusText: p.editFocus.join("\n"),
    featured: p.featured,
    published: p.published,
    sortOrder: p.sortOrder,
  };
}

export default function AdminDashboardClient({
  adminEmail,
  initialProjects,
  initialSettings,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);

  const [activeTab, setActiveTab] = useState<"projects" | "settings">(
    "projects",
  );
  const [projects, setProjects] = useState<PortfolioProject[]>(initialProjects);
  const [settings, setSettings] = useState<SiteSettings>(initialSettings);

  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState<ProjectFormState>(
    emptyForm(initialProjects.length + 1),
  );
  const [saving, setSaving] = useState(false);
  const [uploadingPoster, setUploadingPoster] = useState(false);
  const posterFileRef = useRef<HTMLInputElement>(null);
  const [toast, setToast] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  const compressImageFile = (file: File): Promise<{ blob: Blob; dataUrl: string }> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Could not read image file."));
      reader.onload = () => {
        const img = new window.Image();
        img.onerror = () => reject(new Error("Unsupported image format."));
        img.onload = () => {
          const maxDim = 960;
          const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            reject(new Error("Canvas unavailable."));
            return;
          }
          ctx.drawImage(img, 0, 0, w, h);
          const dataUrl = canvas.toDataURL("image/jpeg", 0.82);
          canvas.toBlob(
            (blob) => {
              if (!blob) {
                reject(new Error("Could not compress image."));
                return;
              }
              resolve({ blob, dataUrl });
            },
            "image/jpeg",
            0.82,
          );
        };
        img.src = String(reader.result);
      };
      reader.readAsDataURL(file);
    });

  const handlePosterFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      notify("err", "Please choose an image file (JPG, PNG, or WebP).");
      return;
    }

    setUploadingPoster(true);
    try {
      const { blob, dataUrl } = await compressImageFile(file);
      const safeName = `${Date.now()}-${slugifyTitle(form.title || "poster") || "poster"}.jpg`;

      // Try Supabase Storage "posters" bucket if it exists; otherwise store compact compressed JPEG directly
      const upload = await supabase.storage
        .from("posters")
        .upload(safeName, blob, {
          contentType: "image/jpeg",
          upsert: true,
        });

      if (!upload.error) {
        const { data: pub } = supabase.storage
          .from("posters")
          .getPublicUrl(safeName);
        if (pub?.publicUrl) {
          setForm((prev) => ({ ...prev, posterUrl: pub.publicUrl }));
          notify("ok", "Poster uploaded.");
          return;
        }
      }

      setForm((prev) => ({ ...prev, posterUrl: dataUrl }));
      notify("ok", "Poster image ready — click Save to apply.");
    } catch (err: unknown) {
      notify("err", extractErrorMessage(err, "Could not process image."));
    } finally {
      setUploadingPoster(false);
    }
  };

  const notify = (type: "ok" | "err", text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4000);
  };

  const parsedPreview = parseVideoUrl(form.videoUrl);
  const previewPoster = resolvePosterUrl(form.posterUrl, form.videoUrl);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  const openCreateForm = () => {
    setForm(emptyForm(projects.length + 1));
    setFormOpen(true);
  };

  const openEditForm = (p: PortfolioProject) => {
    setForm(projectToForm(p));
    setFormOpen(true);
  };

  const handleVideoUrlChange = (val: string) => {
    const parsed = parseVideoUrl(val);
    setForm((prev) => ({
      ...prev,
      videoUrl: val,
      aspectRatio: parsed.suggestedAspect || prev.aspectRatio,
    }));
  };

  const handleTitleChange = (val: string) => {
    setForm((prev) => ({
      ...prev,
      title: val,
      slug: prev.id ? prev.slug : slugifyTitle(val),
    }));
  };

  const refreshProjectsFromDb = async () => {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (!error && data) {
      const mapped: PortfolioProject[] = data.map((row, idx) => {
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
      setProjects(mapped);
    }
  };

  const safeTrim = (val?: string | null) => (val ?? "").trim();

  const extractErrorMessage = (err: unknown, fallback: string) => {
    if (err instanceof Error) return err.message;
    if (
      typeof err === "object" &&
      err !== null &&
      "message" in err &&
      typeof (err as { message?: unknown }).message === "string"
    ) {
      return (err as { message: string }).message;
    }
    return fallback;
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const cleanTitle = safeTrim(form.title);
    const slug = (safeTrim(form.slug) || slugifyTitle(cleanTitle)).toLowerCase();
    const contribution = (form.contributionText ?? "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const editFocus = (form.editFocusText ?? "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const cleanSummary = safeTrim(form.summary);
    const payload = {
      slug,
      title: cleanTitle,
      client: safeTrim(form.client) || "Independent",
      category: safeTrim(form.category) || "Creative Edits",
      year: safeTrim(form.year) || String(new Date().getFullYear()),
      duration: safeTrim(form.duration),
      aspect_ratio: form.aspectRatio,
      video_url: safeTrim(form.videoUrl),
      poster_url: safeTrim(form.posterUrl),
      summary: cleanSummary,
      story: safeTrim(form.story) || cleanSummary,
      contribution,
      edit_focus: editFocus,
      featured: Boolean(form.featured),
      published: Boolean(form.published),
      sort_order: Number(form.sortOrder) || 0,
    };

    try {
      // If setting this project as featured, clear featured on others first
      if (payload.featured) {
        await supabase
          .from("projects")
          .update({ featured: false })
          .neq("slug", slug);
      }

      if (form.id) {
        const { error } = await supabase
          .from("projects")
          .update(payload)
          .eq("id", form.id);
        if (error) throw error;
        notify("ok", "Project updated.");
      } else {
        const { error } = await supabase.from("projects").insert(payload);
        if (error) throw error;
        notify("ok", "Project added to your portfolio.");
      }

      await refreshProjectsFromDb();
      router.refresh();
      setFormOpen(false);
    } catch (err: unknown) {
      notify("err", extractErrorMessage(err, "Could not save project."));
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublished = async (p: PortfolioProject) => {
    const { error } = await supabase
      .from("projects")
      .update({ published: !p.published })
      .eq("id", p.id);
    if (error) {
      notify("err", error.message);
      return;
    }
    await refreshProjectsFromDb();
    notify("ok", p.published ? "Moved to drafts." : "Published to live site.");
  };

  const handleSetFeatured = async (p: PortfolioProject) => {
    await supabase.from("projects").update({ featured: false }).neq("id", p.id);
    const { error } = await supabase
      .from("projects")
      .update({ featured: true })
      .eq("id", p.id);
    if (error) {
      notify("err", error.message);
      return;
    }
    await refreshProjectsFromDb();
    notify("ok", `"${p.title}" is now your Featured Hero Cut.`);
  };

  const handleDeleteProject = async (p: PortfolioProject) => {
    if (!window.confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
    const { error } = await supabase.from("projects").delete().eq("id", p.id);
    if (error) {
      notify("err", error.message);
      return;
    }
    await refreshProjectsFromDb();
    notify("ok", "Project deleted.");
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { error } = await supabase.from("site_settings").upsert({
        id: 1,
        name: safeTrim(settings.name),
        role: safeTrim(settings.role),
        location: safeTrim(settings.location),
        availability: safeTrim(settings.availability),
        contact_email: safeTrim(settings.contactEmail),
        whatsapp_number: safeTrim(settings.whatsappNumber),
        whatsapp_message: safeTrim(settings.whatsappMessage),
        instagram_handle: safeTrim(settings.instagramHandle),
        instagram_url: safeTrim(settings.instagramUrl),
        youtube_url: safeTrim(settings.youtubeUrl),
        tiktok_url: safeTrim(settings.tiktokUrl),
      });
      if (error) throw error;
      notify("ok", "Site & contact settings saved.");
    } catch (err: unknown) {
      notify("err", extractErrorMessage(err, "Failed to save settings."));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-film-bg text-film-ink">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-film-border bg-film-bg/92 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <span className="font-editorial text-2xl text-film-ink">
              Backoffice
            </span>
            <span className="font-mono text-[11px] text-film-muted hidden sm:inline">
              {adminEmail}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-full border border-film-border bg-film-surface px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-film-secondary hover:text-film-ink transition-colors"
            >
              <span>Live Site</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 rounded-full border border-film-border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-film-muted hover:text-film-ink hover:border-film-border-strong transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-full border border-film-border bg-film-elevated px-5 py-3 shadow-2xl flex items-center gap-2.5 font-mono text-xs">
          <span
            className={`h-2 w-2 rounded-full ${
              toast.type === "ok" ? "bg-emerald-400" : "bg-red-400"
            }`}
          />
          <span className="text-film-ink">{toast.text}</span>
        </div>
      )}

      <main className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col gap-10">
        {/* Tabs + Primary Action */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-film-border pb-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-film-border bg-film-surface p-1 self-start">
            <button
              type="button"
              onClick={() => setActiveTab("projects")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
                activeTab === "projects"
                  ? "bg-film-ink text-film-bg font-semibold"
                  : "text-film-secondary hover:text-film-ink"
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              <span>Projects ({projects.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("settings")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
                activeTab === "settings"
                  ? "bg-film-ink text-film-bg font-semibold"
                  : "text-film-secondary hover:text-film-ink"
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Contact &amp; Settings</span>
            </button>
          </div>

          {activeTab === "projects" && (
            <button
              type="button"
              onClick={openCreateForm}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-film-accent px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-film-bg font-semibold hover:bg-film-accent-soft transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add Project</span>
            </button>
          )}
        </div>

        {/* TAB 1: PROJECTS */}
        {activeTab === "projects" && (
          <div className="flex flex-col gap-6">
            <p className="text-sm text-film-secondary font-light max-w-2xl">
              Paste hosted links from{" "}
              <strong className="text-film-ink font-medium">
                YouTube, YouTube Shorts, Vimeo, Google Drive
              </strong>
              , or direct <code className="text-film-ink">.mp4</code> URLs —
              keeping your database lightweight and fast with zero video storage
              bloat.
            </p>

            {/* Project Editor Panel */}
            {formOpen && (
              <div className="rounded-2xl border border-film-accent/40 bg-film-surface p-6 sm:p-8 flex flex-col gap-6">
                <div className="flex items-center justify-between border-b border-film-border pb-4">
                  <h2 className="font-editorial text-3xl text-film-ink">
                    {form.id ? "Edit Project" : "Add New Project"}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setFormOpen(false)}
                    aria-label="Close editor"
                    className="p-2 rounded-full border border-film-border text-film-muted hover:text-film-ink"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <form
                  onSubmit={handleSaveProject}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6"
                >
                  <div className="lg:col-span-8 flex flex-col gap-5">
                    {/* Hosted Video URL */}
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <label
                          htmlFor="proj-video"
                          className="font-mono text-[11px] uppercase tracking-[0.16em] text-film-secondary"
                        >
                          Hosted Video Link *
                        </label>
                        {form.videoUrl && (
                          <span className="font-mono text-[10px] uppercase tracking-wider text-film-accent-soft">
                            Detected: {parsedPreview.label}
                          </span>
                        )}
                      </div>
                      <input
                        id="proj-video"
                        type="text"
                        required
                        value={form.videoUrl}
                        onChange={(e) => handleVideoUrlChange(e.target.value)}
                        placeholder="YouTube, Shorts, Instagram Reel, TikTok, Vimeo, Google Drive, or .mp4"
                        className="rounded-lg border border-film-border bg-film-bg px-4 py-3 text-sm text-film-ink placeholder:text-film-muted focus:border-film-accent focus:outline-none"
                      />
                      {parsedPreview.hint && (
                        <p className="font-mono text-[11px] text-film-muted leading-relaxed">
                          {parsedPreview.hint}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-2">
                        <label
                          htmlFor="proj-title"
                          className="font-mono text-[11px] uppercase tracking-[0.16em] text-film-secondary"
                        >
                          Project Title *
                        </label>
                        <input
                          id="proj-title"
                          type="text"
                          required
                          value={form.title}
                          onChange={(e) => handleTitleChange(e.target.value)}
                          placeholder="e.g. Lagos Fashion Recap"
                          className="rounded-lg border border-film-border bg-film-bg px-4 py-3 text-sm text-film-ink focus:border-film-accent focus:outline-none"
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label
                          htmlFor="proj-slug"
                          className="font-mono text-[11px] uppercase tracking-[0.16em] text-film-secondary"
                        >
                          URL Slug *
                        </label>
                        <input
                          id="proj-slug"
                          type="text"
                          required
                          value={form.slug}
                          onChange={(e) =>
                            setForm({ ...form, slug: slugifyTitle(e.target.value) })
                          }
                          placeholder="lagos-fashion-recap"
                          className="rounded-lg border border-film-border bg-film-bg px-4 py-3 font-mono text-xs text-film-ink focus:border-film-accent focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="flex flex-col gap-2">
                        <label
                          htmlFor="proj-client"
                          className="font-mono text-[11px] uppercase tracking-[0.16em] text-film-secondary"
                        >
                          Client / Brand
                        </label>
                        <input
                          id="proj-client"
                          type="text"
                          value={form.client}
                          onChange={(e) =>
                            setForm({ ...form, client: e.target.value })
                          }
                          placeholder="Brand or Personal"
                          className="rounded-lg border border-film-border bg-film-bg px-4 py-3 text-sm text-film-ink focus:border-film-accent focus:outline-none"
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label
                          htmlFor="proj-category"
                          className="font-mono text-[11px] uppercase tracking-[0.16em] text-film-secondary"
                        >
                          Category
                        </label>
                        <select
                          id="proj-category"
                          value={form.category}
                          onChange={(e) =>
                            setForm({ ...form, category: e.target.value })
                          }
                          className="rounded-lg border border-film-border bg-film-bg px-4 py-3 text-sm text-film-ink focus:border-film-accent focus:outline-none"
                        >
                          {PROJECT_CATEGORY_OPTIONS.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="flex flex-col gap-2">
                        <label
                          htmlFor="proj-aspect"
                          className="font-mono text-[11px] uppercase tracking-[0.16em] text-film-secondary"
                        >
                          Aspect Ratio
                        </label>
                        <select
                          id="proj-aspect"
                          value={form.aspectRatio}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              aspectRatio: e.target.value as AspectRatioOption,
                            })
                          }
                          className="rounded-lg border border-film-border bg-film-bg px-4 py-3 text-sm text-film-ink focus:border-film-accent focus:outline-none"
                        >
                          <option value="9:16">9:16 Vertical (Reels/Shorts)</option>
                          <option value="16:9">16:9 Widescreen (YouTube)</option>
                          <option value="4:3">4:3 Intimate</option>
                          <option value="1:1">1:1 Square</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="flex flex-col gap-2">
                        <label
                          htmlFor="proj-year"
                          className="font-mono text-[11px] uppercase tracking-[0.16em] text-film-secondary"
                        >
                          Year
                        </label>
                        <input
                          id="proj-year"
                          type="text"
                          value={form.year}
                          onChange={(e) =>
                            setForm({ ...form, year: e.target.value })
                          }
                          className="rounded-lg border border-film-border bg-film-bg px-4 py-3 text-sm text-film-ink focus:border-film-accent focus:outline-none"
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label
                          htmlFor="proj-duration"
                          className="font-mono text-[11px] uppercase tracking-[0.16em] text-film-secondary"
                        >
                          Duration
                        </label>
                        <input
                          id="proj-duration"
                          type="text"
                          value={form.duration}
                          onChange={(e) =>
                            setForm({ ...form, duration: e.target.value })
                          }
                          placeholder="00:45"
                          className="rounded-lg border border-film-border bg-film-bg px-4 py-3 text-sm text-film-ink focus:border-film-accent focus:outline-none"
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label
                          htmlFor="proj-order"
                          className="font-mono text-[11px] uppercase tracking-[0.16em] text-film-secondary"
                        >
                          Sort Order
                        </label>
                        <input
                          id="proj-order"
                          type="number"
                          value={form.sortOrder}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              sortOrder: parseInt(e.target.value, 10) || 0,
                            })
                          }
                          className="rounded-lg border border-film-border bg-film-bg px-4 py-3 text-sm text-film-ink focus:border-film-accent focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="proj-poster"
                        className="font-mono text-[11px] uppercase tracking-[0.16em] text-film-secondary"
                      >
                        Poster / Thumbnail URL (optional — auto-filled for YouTube)
                      </label>
                      <input
                        id="proj-poster"
                        type="text"
                        value={form.posterUrl}
                        onChange={(e) =>
                          setForm({ ...form, posterUrl: e.target.value })
                        }
                        placeholder="Leave blank for YouTube thumbnail, or paste image URL"
                        className="rounded-lg border border-film-border bg-film-bg px-4 py-3 text-sm text-film-ink placeholder:text-film-muted focus:border-film-accent focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="proj-summary"
                        className="font-mono text-[11px] uppercase tracking-[0.16em] text-film-secondary"
                      >
                        Short Summary *
                      </label>
                      <textarea
                        id="proj-summary"
                        required
                        rows={2}
                        value={form.summary}
                        onChange={(e) =>
                          setForm({ ...form, summary: e.target.value })
                        }
                        placeholder="1–2 sentences shown on the portfolio card."
                        className="rounded-lg border border-film-border bg-film-bg px-4 py-3 text-sm text-film-ink focus:border-film-accent focus:outline-none resize-none"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="proj-story"
                        className="font-mono text-[11px] uppercase tracking-[0.16em] text-film-secondary"
                      >
                        Project Story / Approach
                      </label>
                      <textarea
                        id="proj-story"
                        rows={3}
                        value={form.story}
                        onChange={(e) =>
                          setForm({ ...form, story: e.target.value })
                        }
                        placeholder="Optional deeper context shown inside the Watch modal & Project Notes page."
                        className="rounded-lg border border-film-border bg-film-bg px-4 py-3 text-sm text-film-ink focus:border-film-accent focus:outline-none resize-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-2">
                        <label
                          htmlFor="proj-contrib"
                          className="font-mono text-[11px] uppercase tracking-[0.16em] text-film-secondary"
                        >
                          Contribution Tags (comma-separated)
                        </label>
                        <input
                          id="proj-contrib"
                          type="text"
                          value={form.contributionText}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              contributionText: e.target.value,
                            })
                          }
                          placeholder="Mobile Capture, Video Editing, Sound Design"
                          className="rounded-lg border border-film-border bg-film-bg px-4 py-3 text-sm text-film-ink focus:border-film-accent focus:outline-none"
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label
                          htmlFor="proj-focus"
                          className="font-mono text-[11px] uppercase tracking-[0.16em] text-film-secondary"
                        >
                          Craft Highlights (one per line)
                        </label>
                        <textarea
                          id="proj-focus"
                          rows={2}
                          value={form.editFocusText}
                          onChange={(e) =>
                            setForm({ ...form, editFocusText: e.target.value })
                          }
                          placeholder="Beat-synced pacing&#10;Clean captioning"
                          className="rounded-lg border border-film-border bg-film-bg px-4 py-3 text-sm text-film-ink focus:border-film-accent focus:outline-none resize-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Right Preview & Toggles */}
                  <div className="lg:col-span-4 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-film-border pt-6 lg:pt-0 lg:pl-6">
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-film-muted">
                          Card Poster Preview
                        </span>
                        {form.posterUrl && (
                          <button
                            type="button"
                            onClick={() => setForm({ ...form, posterUrl: "" })}
                            className="font-mono text-[10px] uppercase tracking-wider text-film-muted hover:text-red-400 transition-colors"
                          >
                            Clear
                          </button>
                        )}
                      </div>

                      <input
                        ref={posterFileRef}
                        type="file"
                        accept="image/*"
                        onChange={handlePosterFileChange}
                        className="hidden"
                      />

                      <button
                        type="button"
                        onClick={() => posterFileRef.current?.click()}
                        className={`group relative w-full max-w-[240px] overflow-hidden rounded-xl border border-dashed border-film-border-strong bg-film-bg text-left hover:border-film-accent transition-colors ${
                          form.aspectRatio === "16:9"
                            ? "aspect-video"
                            : form.aspectRatio === "1:1"
                              ? "aspect-square"
                              : form.aspectRatio === "4:3"
                                ? "aspect-[4/3]"
                                : "aspect-[4/5]"
                        }`}
                      >
                        <MediaImage
                          src={previewPoster}
                          alt={form.title || "Upload poster image"}
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1.5 text-white">
                          <ImagePlus className="w-5 h-5 text-film-accent-soft" />
                          <span className="font-mono text-[10px] uppercase tracking-[0.16em]">
                            {uploadingPoster ? "Processing..." : "Change Poster"}
                          </span>
                        </div>
                      </button>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          disabled={uploadingPoster}
                          onClick={() => posterFileRef.current?.click()}
                          className="inline-flex items-center gap-1.5 rounded-full border border-film-border-strong bg-film-bg px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-film-ink hover:border-film-accent hover:text-film-accent-soft transition-colors disabled:opacity-50"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          <span>
                            {uploadingPoster
                              ? "Uploading..."
                              : "Upload Poster Image"}
                          </span>
                        </button>
                      </div>

                      <p className="font-mono text-[10px] text-film-muted leading-relaxed">
                        Click the preview to upload a cover image from your
                        device, or paste an image URL in the field on the left.
                      </p>

                      <label className="flex items-center gap-3 cursor-pointer pt-2">
                        <input
                          type="checkbox"
                          checked={form.featured}
                          onChange={(e) =>
                            setForm({ ...form, featured: e.target.checked })
                          }
                          className="h-4 w-4 accent-[#D47145]"
                        />
                        <span className="text-sm text-film-ink">
                          Set as Featured Hero Cut
                        </span>
                      </label>

                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={form.published}
                          onChange={(e) =>
                            setForm({ ...form, published: e.target.checked })
                          }
                          className="h-4 w-4 accent-[#D47145]"
                        />
                        <span className="text-sm text-film-ink">
                          Published (visible on site)
                        </span>
                      </label>
                    </div>

                    <div className="flex flex-col gap-2.5 pt-4 border-t border-film-border">
                      <button
                        type="submit"
                        disabled={saving}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-film-ink px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] text-film-bg font-semibold hover:bg-film-accent transition-colors disabled:opacity-50"
                      >
                        <Check className="w-4 h-4" />
                        <span>
                          {saving
                            ? "Saving..."
                            : form.id
                              ? "Save Changes"
                              : "Create Project"}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormOpen(false)}
                        className="rounded-full border border-film-border px-6 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-film-muted hover:text-film-ink"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            )}

            {/* Existing Projects List */}
            <div className="divide-y divide-film-border rounded-2xl border border-film-border bg-film-surface/60 overflow-hidden">
              {projects.length === 0 ? (
                <div className="p-12 text-center text-sm text-film-muted">
                  No projects yet. Click &ldquo;Add Project&rdquo; to publish
                  your first video link.
                </div>
              ) : (
                projects.map((project) => {
                  const provider = parseVideoUrl(project.videoUrl).label;
                  return (
                    <div
                      key={project.id}
                      className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-film-surface transition-colors"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="relative h-16 w-14 rounded-lg overflow-hidden border border-film-border shrink-0 bg-film-bg">
                          <MediaImage
                            src={project.posterUrl}
                            alt={project.title}
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>

                        <div className="min-w-0 flex flex-col gap-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-editorial text-2xl text-film-ink truncate">
                              {project.title}
                            </span>
                            {project.featured && (
                              <span className="rounded-full bg-film-accent/15 border border-film-accent/40 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-film-accent-soft">
                                Featured
                              </span>
                            )}
                            {!project.published && (
                              <span className="rounded-full bg-white/5 border border-film-border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-film-muted">
                                Draft
                              </span>
                            )}
                          </div>
                          <div className="font-mono text-[11px] text-film-muted truncate">
                            {project.category} · {project.aspectRatio} ·{" "}
                            {provider}
                            {project.duration ? ` · ${project.duration}` : ""}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {!project.featured && (
                          <button
                            type="button"
                            onClick={() => handleSetFeatured(project)}
                            title="Set as Featured Hero Cut"
                            className="inline-flex items-center gap-1 rounded-full border border-film-border px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-film-secondary hover:border-film-accent hover:text-film-accent-soft transition-colors"
                          >
                            <Star className="w-3 h-3" />
                            <span>Feature</span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => handleTogglePublished(project)}
                          title={
                            project.published
                              ? "Unpublish (hide)"
                              : "Publish (show)"
                          }
                          className="p-2 rounded-full border border-film-border text-film-secondary hover:text-film-ink transition-colors"
                        >
                          {project.published ? (
                            <Eye className="w-3.5 h-3.5" />
                          ) : (
                            <EyeOff className="w-3.5 h-3.5" />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => openEditForm(project)}
                          aria-label={`Edit ${project.title}`}
                          className="p-2 rounded-full border border-film-border text-film-secondary hover:text-film-ink transition-colors"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeleteProject(project)}
                          aria-label={`Delete ${project.title}`}
                          className="p-2 rounded-full border border-film-border text-film-muted hover:text-red-400 hover:border-red-500/40 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* TAB 2: CONTACT & SITE SETTINGS */}
        {activeTab === "settings" && (
          <form
            onSubmit={handleSaveSettings}
            className="rounded-2xl border border-film-border bg-film-surface/80 p-6 sm:p-8 flex flex-col gap-6 max-w-3xl"
          >
            <div>
              <h2 className="font-editorial text-3xl text-film-ink">
                Contact &amp; Identity Settings
              </h2>
              <p className="text-sm text-film-secondary font-light mt-1">
                Updates your Email, WhatsApp link, and social channels across
                the entire portfolio immediately.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <label className="font-mono text-[11px] uppercase tracking-[0.16em] text-film-secondary">
                  Display Name
                </label>
                <input
                  type="text"
                  required
                  value={settings.name}
                  onChange={(e) =>
                    setSettings({ ...settings, name: e.target.value })
                  }
                  className="rounded-lg border border-film-border bg-film-bg px-4 py-3 text-sm text-film-ink focus:border-film-accent focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-mono text-[11px] uppercase tracking-[0.16em] text-film-secondary">
                  Role / Headline Badge
                </label>
                <input
                  type="text"
                  required
                  value={settings.role}
                  onChange={(e) =>
                    setSettings({ ...settings, role: e.target.value })
                  }
                  className="rounded-lg border border-film-border bg-film-bg px-4 py-3 text-sm text-film-ink focus:border-film-accent focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-mono text-[11px] uppercase tracking-[0.16em] text-film-secondary">
                  Location
                </label>
                <input
                  type="text"
                  value={settings.location}
                  onChange={(e) =>
                    setSettings({ ...settings, location: e.target.value })
                  }
                  className="rounded-lg border border-film-border bg-film-bg px-4 py-3 text-sm text-film-ink focus:border-film-accent focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-mono text-[11px] uppercase tracking-[0.16em] text-film-secondary">
                  Contact Email *
                </label>
                <input
                  type="email"
                  required
                  value={settings.contactEmail}
                  onChange={(e) =>
                    setSettings({ ...settings, contactEmail: e.target.value })
                  }
                  className="rounded-lg border border-film-border bg-film-bg px-4 py-3 text-sm text-film-ink focus:border-film-accent focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-film-border">
              <div className="flex flex-col gap-2">
                <label className="font-mono text-[11px] uppercase tracking-[0.16em] text-film-secondary">
                  WhatsApp Number (with country code)
                </label>
                <input
                  type="text"
                  value={settings.whatsappNumber}
                  onChange={(e) =>
                    setSettings({ ...settings, whatsappNumber: e.target.value })
                  }
                  placeholder="+234 801 234 5678"
                  className="rounded-lg border border-film-border bg-film-bg px-4 py-3 text-sm text-film-ink placeholder:text-film-muted focus:border-film-accent focus:outline-none"
                />
                <span className="font-mono text-[10px] text-film-muted truncate">
                  Link preview:{" "}
                  {buildWhatsAppUrl(settings.whatsappNumber)}
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-mono text-[11px] uppercase tracking-[0.16em] text-film-secondary">
                  Default WhatsApp Greeting
                </label>
                <input
                  type="text"
                  value={settings.whatsappMessage}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      whatsappMessage: e.target.value,
                    })
                  }
                  className="rounded-lg border border-film-border bg-film-bg px-4 py-3 text-sm text-film-ink focus:border-film-accent focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-film-border">
              <div className="flex flex-col gap-2">
                <label className="font-mono text-[11px] uppercase tracking-[0.16em] text-film-secondary">
                  Instagram URL
                </label>
                <input
                  type="url"
                  value={settings.instagramUrl}
                  onChange={(e) =>
                    setSettings({ ...settings, instagramUrl: e.target.value })
                  }
                  placeholder="https://instagram.com/..."
                  className="rounded-lg border border-film-border bg-film-bg px-4 py-3 text-sm text-film-ink focus:border-film-accent focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-mono text-[11px] uppercase tracking-[0.16em] text-film-secondary">
                  YouTube URL
                </label>
                <input
                  type="url"
                  value={settings.youtubeUrl}
                  onChange={(e) =>
                    setSettings({ ...settings, youtubeUrl: e.target.value })
                  }
                  placeholder="https://youtube.com/..."
                  className="rounded-lg border border-film-border bg-film-bg px-4 py-3 text-sm text-film-ink focus:border-film-accent focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-mono text-[11px] uppercase tracking-[0.16em] text-film-secondary">
                  TikTok URL
                </label>
                <input
                  type="url"
                  value={settings.tiktokUrl ?? ""}
                  onChange={(e) =>
                    setSettings({ ...settings, tiktokUrl: e.target.value })
                  }
                  placeholder="https://tiktok.com/@..."
                  className="rounded-lg border border-film-border bg-film-bg px-4 py-3 text-sm text-film-ink focus:border-film-accent focus:outline-none"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-full bg-film-ink px-7 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-film-bg font-semibold hover:bg-film-accent transition-colors disabled:opacity-50"
              >
                <Check className="w-4 h-4" />
                <span>{saving ? "Saving..." : "Save Settings"}</span>
              </button>
            </div>
          </form>
        )}
      </main>
    </div>
  );
}
