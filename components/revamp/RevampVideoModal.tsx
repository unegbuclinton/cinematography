"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { PortfolioProject } from "@/lib/portfolio-data";
import HostedVideoPlayer from "@/components/revamp/HostedVideoPlayer";

interface RevampVideoModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export default function RevampVideoModal({
  project,
  onClose,
}: RevampVideoModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Watching ${project.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 backdrop-blur-xl p-4 sm:p-6 md:p-10 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl rounded-2xl border border-film-border bg-film-surface shadow-2xl overflow-hidden my-auto"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-film-border px-5 py-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-[11px] text-film-accent">
                  {project.indexLabel}
                </span>
                <span className="truncate font-editorial text-xl text-film-ink">
                  {project.title}
                </span>
                <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-[0.18em] text-film-muted border border-film-border rounded-full px-2.5 py-0.5">
                  {project.formatLabel}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close video player"
                className="inline-flex items-center gap-1.5 rounded-full border border-film-border bg-film-elevated px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-film-secondary hover:text-film-ink hover:border-film-border-strong transition-colors"
              >
                <span className="hidden sm:inline">Close</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Video Stage + Context Panel */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 bg-[#090808] flex items-center justify-center p-4 sm:p-6">
                <HostedVideoPlayer
                  videoUrl={project.videoUrl}
                  posterUrl={project.posterUrl}
                  title={project.title}
                  aspectRatio={project.aspectRatio}
                  autoPlay={true}
                />
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-film-border">
                <div className="flex flex-col gap-5">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-film-accent">
                      {project.category} · {project.year}
                    </div>
                    <h3 className="font-editorial text-3xl text-film-ink mt-1.5 leading-tight">
                      {project.title}
                    </h3>
                    <p className="font-mono text-xs text-film-muted mt-1">
                      {project.client}
                    </p>
                  </div>

                  <p className="text-sm text-film-secondary leading-relaxed">
                    {project.story || project.summary}
                  </p>

                  {project.contribution.length > 0 && (
                    <div className="flex flex-col gap-2 pt-2 border-t border-film-border">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-film-muted">
                        Contribution
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {project.contribution.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-film-border bg-film-elevated px-3 py-1 font-mono text-[11px] text-film-ink"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-3 pt-4 border-t border-film-border">
                  <Link
                    href={`/work/${project.slug}`}
                    onClick={onClose}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-film-ink px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-film-bg font-semibold hover:bg-film-accent transition-colors"
                  >
                    <span>Full Project Notes</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/#contact"
                    onClick={onClose}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-film-border px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-film-secondary hover:text-film-ink hover:border-film-border-strong transition-colors"
                  >
                    <span>Inquire About Similar Work</span>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
