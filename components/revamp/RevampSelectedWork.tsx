"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { PortfolioProject } from "@/lib/portfolio-data";
import { parseVideoUrl } from "@/lib/video";
import MediaImage from "@/components/revamp/MediaImage";

interface PreviewCardFrameProps {
  project: PortfolioProject;
  onWatch: (project: PortfolioProject) => void;
  priority?: boolean;
  aspectClass?: string;
}

function UniformVideoFrame({
  project,
  onWatch,
  priority = false,
  aspectClass = "aspect-[4/5]",
}: PreviewCardFrameProps) {
  const parsed = parseVideoUrl(project.videoUrl);
  const canHoverPreview = parsed.provider === "direct";

  const [hovered, setHovered] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [hasMountedVideo, setHasMountedVideo] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (hovered && canHoverPreview) {
      setHasMountedVideo(true);
    }
  }, [hovered, canHoverPreview]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !canHoverPreview) return;
    if (hovered) {
      v.play().catch(() => {});
    } else {
      v.pause();
      if (v.currentTime > 0) v.currentTime = 0;
    }
  }, [hovered, hasMountedVideo, canHoverPreview]);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group/frame relative w-full overflow-hidden rounded-xl border border-film-border bg-film-elevated transition-all duration-500 hover:border-film-border-strong ${aspectClass}`}
    >
      <MediaImage
        src={project.posterUrl}
        alt={`${project.title} — ${project.client}`}
        priority={priority}
        sizes="(max-width: 768px) 100vw, 480px"
        className={`object-cover transition-transform duration-700 ease-out group-hover/frame:scale-[1.04] ${
          hovered && videoReady && canHoverPreview ? "opacity-0" : "opacity-100"
        }`}
      />

      {canHoverPreview && hasMountedVideo && (
        <video
          ref={videoRef}
          src={project.videoUrl}
          poster={project.posterUrl}
          muted
          loop
          playsInline
          preload="none"
          onCanPlay={() => setVideoReady(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            hovered && videoReady ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/15"
      />

      {/* Top-Left Format Pill */}
      <div className="absolute top-3.5 left-3.5">
        <span className="inline-block rounded-full bg-black/60 backdrop-blur-md border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-film-ink">
          {project.indexLabel} · {project.formatLabel}
        </span>
      </div>

      {/* Bottom-Right Duration or Provider Badge */}
      <div className="absolute bottom-3.5 right-3.5">
        <span className="inline-block rounded-full bg-black/60 backdrop-blur-md border border-white/10 px-2.5 py-1 font-mono text-[10px] tabular-nums text-white/90">
          {project.duration || parsed.label}
        </span>
      </div>

      {/* Center Play Button */}
      <button
        type="button"
        onClick={() => onWatch(project)}
        aria-label={`Watch ${project.title}`}
        className="absolute inset-0 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-film-accent"
      >
        <span className="flex items-center gap-2 rounded-full bg-film-bg/85 backdrop-blur-md border border-white/20 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-film-ink shadow-xl transition-all duration-300 group-hover/frame:scale-105 group-hover/frame:bg-film-accent group-hover/frame:text-film-bg group-hover/frame:border-film-accent">
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>Watch</span>
        </span>
      </button>
    </div>
  );
}

interface RevampSelectedWorkProps {
  projects: PortfolioProject[];
  onOpenProject: (project: PortfolioProject) => void;
}

export default function RevampSelectedWork({
  projects,
  onOpenProject,
}: RevampSelectedWorkProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ["All", ...unique];
  }, [projects]);

  const visibleProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  // Lead spotlight shown only when viewing All and there are multiple projects
  const leadProject =
    activeCategory === "All" && visibleProjects.length > 1
      ? visibleProjects.find((p) => p.featured) || visibleProjects[0]
      : undefined;

  const gridProjects = leadProject
    ? visibleProjects.filter((p) => p.id !== leadProject.id)
    : visibleProjects;

  // Smart column count so there is never an awkward empty column
  const gridColsClass =
    gridProjects.length === 1
      ? "grid-cols-1 max-w-xl"
      : gridProjects.length === 2
        ? "grid-cols-1 md:grid-cols-2"
        : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <section
      id="work"
      className="scroll-mt-24 py-24 md:py-32 border-b border-film-border"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col gap-12 md:gap-16">
        {/* Editorial Section Header + Sliding Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-film-border pb-8">
          <div className="flex flex-col gap-3 max-w-xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-film-accent">
              Selected Work
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl text-film-ink leading-[1.02]">
              Cuts built to hold{" "}
              <span className="italic text-film-secondary">attention.</span>
            </h2>
            <p className="text-sm sm:text-base text-film-secondary font-light leading-relaxed">
              Curated pieces across brand, creative edits, and personal
              storytelling. Watch instantly here or open full project notes.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2"
          >
            {categories.map((cat) => {
              const count =
                cat === "All"
                  ? projects.length
                  : projects.filter((p) => p.category === cat).length;
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`relative rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors border ${
                    active
                      ? "text-film-bg border-film-ink font-semibold"
                      : "bg-film-surface text-film-secondary border-film-border hover:border-film-border-strong hover:text-film-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeWorkCategory"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-film-ink"
                    />
                  )}
                  <span className="relative z-10">
                    {cat}{" "}
                    <span className={active ? "opacity-65" : "text-film-muted"}>
                      ({count})
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 1. Balanced Full-Width Featured Spotlight (Clean Aligned 2-Column) */}
        {leadProject && (
          <motion.article
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-2xl border border-film-border bg-film-surface/70 p-6 sm:p-8 lg:p-10"
          >
            <div className="lg:col-span-5">
              <UniformVideoFrame
                project={leadProject}
                onWatch={onOpenProject}
                priority
                aspectClass={
                  leadProject.aspectRatio === "16:9"
                    ? "aspect-video"
                    : "aspect-[4/5]"
                }
              />
            </div>

            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
                <span className="rounded-full border border-film-accent/40 bg-film-accent/10 px-3 py-1 text-film-accent-soft">
                  Featured Cut
                </span>
                <span className="text-film-muted">
                  {leadProject.category} · {leadProject.year}
                </span>
              </div>

              <div>
                <h3 className="font-editorial text-3xl sm:text-5xl text-film-ink leading-tight">
                  {leadProject.title}
                </h3>
                <p className="font-mono text-xs text-film-muted mt-2">
                  Client: {leadProject.client}
                </p>
              </div>

              <p className="text-sm sm:text-base text-film-secondary font-light leading-relaxed max-w-[54ch]">
                {leadProject.summary}
              </p>

              {leadProject.contribution.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {leadProject.contribution.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-film-border bg-film-elevated px-3 py-1 font-mono text-[11px] text-film-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenProject(leadProject)}
                  className="inline-flex items-center gap-2 rounded-full bg-film-ink px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] text-film-bg font-semibold hover:bg-film-accent transition-all duration-300 hover:-translate-y-0.5"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Watch Cut</span>
                </button>

                <Link
                  href={`/work/${leadProject.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-film-border-strong px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] text-film-ink hover:border-film-accent hover:text-film-accent-soft transition-colors"
                >
                  <span>Project Notes</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.article>
        )}

        {/* 2. Uniform Equal-Height Aligned Project Grid */}
        {visibleProjects.length === 0 ? (
          <div className="rounded-2xl border border-film-border bg-film-surface/55 px-6 py-16 text-center flex flex-col items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-film-muted">
              New Reel Coming Soon
            </span>
            <p className="font-editorial text-2xl sm:text-3xl text-film-ink">
              Featured cuts are currently being curated.
            </p>
            <p className="text-sm text-film-secondary max-w-md font-light">
              Reach out below to request private work samples or discuss an
              upcoming project.
            </p>
          </div>
        ) : (
        <div className={`grid ${gridColsClass} gap-8 items-stretch`}>
          {gridProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.45,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col justify-between rounded-2xl border border-film-border bg-film-surface/55 p-4 sm:p-5 transition-all duration-300 hover:border-film-border-strong hover:-translate-y-1"
            >
              <div className="flex flex-col gap-5">
                <UniformVideoFrame
                  project={project}
                  onWatch={onOpenProject}
                  aspectClass="aspect-[4/5]"
                />

                <div className="flex flex-col gap-2.5 px-1">
                  <div className="flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.18em]">
                    <span className="text-film-accent truncate">
                      {project.category}
                    </span>
                    <span className="text-film-muted shrink-0">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="font-editorial text-3xl text-film-ink leading-tight">
                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      className="text-left hover:text-film-accent-soft transition-colors focus:outline-none"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <p className="text-sm text-film-secondary font-light leading-relaxed line-clamp-3">
                    {project.summary}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 px-1 border-t border-film-border flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onOpenProject(project)}
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-film-ink hover:text-film-accent-soft transition-colors"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>Watch</span>
                </button>

                <Link
                  href={`/work/${project.slug}`}
                  className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.16em] text-film-muted hover:text-film-ink transition-colors"
                >
                  <span>Notes</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
        )}
      </div>
    </section>
  );
}
