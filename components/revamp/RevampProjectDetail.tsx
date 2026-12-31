"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { PortfolioProject, SiteSettings } from "@/lib/portfolio-data";
import RevampHeader from "@/components/revamp/RevampHeader";
import RevampFooter from "@/components/revamp/RevampFooter";
import HostedVideoPlayer from "@/components/revamp/HostedVideoPlayer";
import MediaImage from "@/components/revamp/MediaImage";

interface RevampProjectDetailProps {
  project: PortfolioProject;
  nextProject: PortfolioProject | null;
  settings: SiteSettings;
}

export default function RevampProjectDetail({
  project,
  nextProject,
  settings,
}: RevampProjectDetailProps) {
  return (
    <div className="revamp-shell min-h-screen flex flex-col bg-film-bg text-film-ink font-sans antialiased">
      <div className="revamp-grain" aria-hidden="true" />
      <RevampHeader settings={settings} />

      <main className="flex-grow">
        <article className="pt-28 sm:pt-36 pb-24 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col gap-16 md:gap-20">
          {/* Top Breadcrumb */}
          <div className="flex items-center justify-between border-b border-film-border pb-6">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-film-secondary hover:text-film-accent-soft transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Selected Work</span>
            </Link>

            <span className="font-mono text-xs uppercase tracking-[0.18em] text-film-muted">
              {project.indexLabel} · {project.category} · {project.year}
            </span>
          </div>

          {/* Main Spread */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6 flex justify-center lg:justify-start">
              <HostedVideoPlayer
                videoUrl={project.videoUrl}
                posterUrl={project.posterUrl}
                title={project.title}
                aspectRatio={project.aspectRatio}
                autoPlay={false}
              />
            </div>

            <div className="lg:col-span-6 flex flex-col gap-8">
              <div className="flex flex-col gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-film-accent">
                  {project.client}
                </span>
                <h1 className="font-editorial text-4xl sm:text-6xl text-film-ink leading-[1.02]">
                  {project.title}
                </h1>
                {project.summary && (
                  <p className="text-base sm:text-lg text-film-secondary font-light leading-relaxed pt-2">
                    {project.summary}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {project.contribution.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-film-border bg-film-surface px-3.5 py-1.5 font-mono text-[11px] text-film-ink"
                  >
                    {item}
                  </span>
                ))}
                <span className="rounded-full border border-film-border bg-film-surface px-3.5 py-1.5 font-mono text-[11px] text-film-muted">
                  {project.formatLabel}
                  {project.duration ? ` · ${project.duration}` : ""}
                </span>
              </div>

              {project.story && (
                <div className="pt-6 border-t border-film-border flex flex-col gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-film-muted">
                    The Approach
                  </span>
                  <p className="text-sm sm:text-base text-film-secondary font-light leading-relaxed">
                    {project.story}
                  </p>
                </div>
              )}

              {project.editFocus.length > 0 && (
                <div className="pt-6 border-t border-film-border flex flex-col gap-3.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-film-muted">
                    Craft Highlights
                  </span>
                  <ul className="flex flex-col gap-2.5">
                    {project.editFocus.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-film-secondary font-light"
                      >
                        <Check className="w-4 h-4 text-film-accent shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.credits.length > 0 && (
                <div className="pt-6 border-t border-film-border grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.credits.map((credit) => (
                    <div key={credit.role} className="flex flex-col gap-0.5">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-film-muted">
                        {credit.role}
                      </span>
                      <span className="text-sm text-film-ink">
                        {credit.name}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div className="pt-4">
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-film-ink px-6 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-film-bg font-semibold hover:bg-film-accent transition-colors"
                >
                  <span>Want Something Like This?</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Supporting Stills */}
          {project.stills.length > 0 && (
            <section className="pt-14 border-t border-film-border flex flex-col gap-8">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-film-accent">
                  Selected Frames
                </span>
                <h2 className="font-editorial text-3xl text-film-ink mt-1">
                  Stills from the cut
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl">
                {project.stills.map((still) => (
                  <figure key={still.url} className="flex flex-col gap-2.5">
                    <div
                      className={`relative overflow-hidden rounded-xl border border-film-border bg-film-surface ${
                        project.aspectRatio === "9:16"
                          ? "aspect-[9/14]"
                          : "aspect-[4/3]"
                      }`}
                    >
                      <MediaImage
                        src={still.url}
                        alt={still.caption}
                        sizes="(max-width: 768px) 100vw, 380px"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="font-mono text-[11px] text-film-muted">
                      {still.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          {/* Next Project */}
          {nextProject && (
            <section className="pt-12 border-t border-film-border">
              <Link
                href={`/work/${nextProject.slug}`}
                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-6 rounded-2xl border border-film-border bg-film-surface/70 p-7 sm:p-10 hover:border-film-accent transition-colors"
              >
                <div className="flex flex-col gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-film-accent">
                    <span>Next Cut</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                  <h3 className="font-editorial text-3xl sm:text-5xl text-film-ink group-hover:text-film-accent-soft transition-colors">
                    {nextProject.title}
                  </h3>
                  <span className="font-mono text-xs text-film-muted">
                    {nextProject.category} · {nextProject.formatLabel}
                    {nextProject.duration ? ` · ${nextProject.duration}` : ""}
                  </span>
                </div>

                <div className="relative h-24 w-24 sm:h-28 sm:w-28 rounded-xl overflow-hidden border border-film-border shrink-0">
                  <MediaImage
                    src={nextProject.posterUrl}
                    alt={nextProject.title}
                    sizes="112px"
                    className="object-cover"
                  />
                </div>
              </Link>
            </section>
          )}
        </article>
      </main>

      <RevampFooter settings={settings} />
    </div>
  );
}
