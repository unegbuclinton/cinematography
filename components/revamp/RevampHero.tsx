"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Expand,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  PortfolioProject,
  revampProfile,
  SiteSettings,
} from "@/lib/portfolio-data";
import { parseVideoUrl } from "@/lib/video";
import MediaImage from "@/components/revamp/MediaImage";

interface RevampHeroProps {
  projects: PortfolioProject[];
  settings: SiteSettings;
  onOpenProject: (project: PortfolioProject) => void;
}

const tickerItems = [
  "Mobile Videography",
  "Video Editing",
  "Brand Reels",
  "Creative Transitions",
  "Talking-Head & Podcasts",
  "Personal Storytelling",
  "Sound & Pacing",
];

export default function RevampHero({
  projects,
  settings,
  onOpenProject,
}: RevampHeroProps) {
  const initialIndex = Math.max(
    0,
    projects.findIndex((p) => p.featured),
  );
  const [activeIdx, setActiveIdx] = useState(initialIndex);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const heroProject = projects[activeIdx] || projects[0];
  const parsed = heroProject ? parseVideoUrl(heroProject.videoUrl) : null;
  const isDirectVideo = parsed?.provider === "direct";

  const handleSelectReel = (idx: number) => {
    setActiveIdx(idx);
    setIsPlaying(true);
    setIsMuted(true);
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    const next = !isMuted;
    v.muted = next;
    setIsMuted(next);
  };

  const reelChoices = projects.slice(0, 3);

  return (
    <>
      <section className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 overflow-hidden border-b border-film-border">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[440px] w-[440px] rounded-full bg-film-accent/[0.07] blur-[130px]"
        />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Column: Positioning, Clarity, CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className={`${heroProject ? "lg:col-span-7" : "lg:col-span-10"} flex flex-col gap-7`}
            >
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-film-secondary">
                <span className="inline-flex items-center gap-2 rounded-full border border-film-border bg-film-surface px-3.5 py-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-film-accent" />
                  <span>{settings.role}</span>
                </span>
                <span className="text-film-muted">{settings.location}</span>
              </div>

              <h1 className="font-editorial text-[42px] sm:text-6xl lg:text-[64px] xl:text-[72px] leading-[1.0] tracking-[-0.02em] text-film-ink font-normal">
                {revampProfile.heroHeadlineLine1}
                <br />
                <span className="italic text-film-accent-soft">
                  {revampProfile.heroHeadlineLine2}
                </span>
              </h1>

              <p className="max-w-[54ch] text-base sm:text-lg text-film-secondary leading-relaxed font-light">
                {revampProfile.heroSubcopy}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  href="/#work"
                  className="inline-flex items-center gap-2.5 rounded-full bg-film-ink px-7 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-film-bg font-semibold hover:bg-film-accent transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span>Explore My Work</span>
                  <ArrowDown className="w-3.5 h-3.5" />
                </Link>

                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2.5 rounded-full border border-film-border-strong bg-film-surface px-7 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-film-ink hover:border-film-accent hover:text-film-accent-soft transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span>Let&apos;s Work Together</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-7 mt-2 border-t border-film-border max-w-xl">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-film-muted">
                    Capture
                  </div>
                  <div className="text-xs sm:text-sm text-film-ink mt-1">
                    Mobile Videography
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-film-muted">
                    Post-Production
                  </div>
                  <div className="text-xs sm:text-sm text-film-ink mt-1">
                    Intentional Editing
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-film-muted">
                    Availability
                  </div>
                  <div className="text-xs sm:text-sm text-film-ink mt-1">
                    Lagos &amp; Remote
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Interactive Native Cinema Frame */}
            {heroProject && (
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.75,
                  delay: 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="lg:col-span-5 flex flex-col items-center lg:items-end"
              >
                <div className="w-full max-w-[330px] sm:max-w-[355px] flex flex-col gap-3.5">
                  <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl border border-film-border-strong bg-film-surface shadow-[0_24px_80px_rgba(0,0,0,0.6)]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={heroProject.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0"
                      >
                        {isDirectVideo ? (
                          <video
                            ref={videoRef}
                            src={heroProject.videoUrl}
                            poster={heroProject.posterUrl}
                            autoPlay
                            loop
                            muted={isMuted}
                            playsInline
                            preload="metadata"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <button
                            type="button"
                            onClick={() => onOpenProject(heroProject)}
                            aria-label={`Watch ${heroProject.title}`}
                            className="group relative h-full w-full"
                          >
                            <MediaImage
                              src={heroProject.posterUrl}
                              alt={heroProject.title}
                              priority
                              className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <span className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/15 transition-colors">
                              <span className="h-14 w-14 rounded-full bg-film-bg/85 border border-white/25 flex items-center justify-center text-film-ink group-hover:bg-film-accent group-hover:text-film-bg transition-colors shadow-xl">
                                <Play className="w-5 h-5 ml-0.5 fill-current" />
                              </span>
                            </span>
                          </button>
                        )}
                      </motion.div>
                    </AnimatePresence>

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
                    />

                    {/* Top-left tag only — top-right stays unobstructed */}
                    <div className="absolute top-3.5 left-3.5">
                      <span className="inline-block rounded-full bg-black/60 backdrop-blur-md border border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-film-ink">
                        Featured Cut
                        {heroProject.duration ? ` · ${heroProject.duration}` : ""}
                      </span>
                    </div>

                    {/* Bottom Controls */}
                    <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      {isDirectVideo ? (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={togglePlay}
                            aria-label={
                              isPlaying ? "Pause hero video" : "Play hero video"
                            }
                            className="inline-flex items-center gap-1.5 rounded-full bg-black/65 backdrop-blur-md border border-white/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white hover:bg-film-accent hover:text-film-bg hover:border-film-accent transition-colors"
                          >
                            {isPlaying ? (
                              <>
                                <Pause className="w-3 h-3 fill-current" />
                                <span>Pause</span>
                              </>
                            ) : (
                              <>
                                <Play className="w-3 h-3 fill-current" />
                                <span>Play</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={toggleMute}
                            aria-label={
                              isMuted ? "Unmute hero video" : "Mute hero video"
                            }
                            className="inline-flex items-center gap-1.5 rounded-full bg-black/65 backdrop-blur-md border border-white/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white hover:border-white/40 transition-colors"
                          >
                            {isMuted ? (
                              <>
                                <VolumeX className="w-3 h-3 text-film-accent-soft" />
                                <span>Muted</span>
                              </>
                            ) : (
                              <>
                                <Volume2 className="w-3 h-3 text-emerald-400" />
                                <span>Sound</span>
                              </>
                            )}
                          </button>
                        </div>
                      ) : (
                        <span className="rounded-full bg-black/65 backdrop-blur-md border border-white/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white/85">
                          {parsed?.label}
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => onOpenProject(heroProject)}
                        aria-label="Open featured cut in full player"
                        className="inline-flex items-center gap-1.5 rounded-full bg-black/65 backdrop-blur-md border border-white/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/90 hover:border-film-accent hover:text-film-accent-soft transition-colors"
                      >
                        <Expand className="w-3 h-3" />
                        <span>Full</span>
                      </button>
                    </div>
                  </div>

                  {/* Interactive Reel Switcher Strip */}
                  {reelChoices.length > 1 && (
                    <div className="flex items-center justify-between gap-2 px-0.5">
                      <div className="flex items-center gap-1.5">
                        {reelChoices.map((reel, idx) => {
                          const isCurrent = idx === activeIdx;
                          return (
                            <button
                              key={reel.id}
                              type="button"
                              onClick={() => handleSelectReel(idx)}
                              aria-label={`Preview ${reel.title}`}
                              className={`rounded-full px-2.5 py-1 font-mono text-[10px] transition-colors border ${
                                isCurrent
                                  ? "bg-film-ink text-film-bg border-film-ink font-semibold"
                                  : "bg-film-surface text-film-muted border-film-border hover:text-film-ink"
                              }`}
                            >
                              {reel.indexLabel}
                            </button>
                          );
                        })}
                      </div>
                      <span className="truncate font-mono text-[11px] text-film-muted">
                        {heroProject.title}
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Quiet Editorial Craft Marquee Strip */}
      <div
        aria-hidden="true"
        className="w-full overflow-hidden border-b border-film-border bg-film-surface/50 py-3.5 select-none"
      >
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8">
              {tickerItems.map((item) => (
                <div
                  key={`${dup}-${item}`}
                  className="flex items-center gap-8 font-mono text-[11px] uppercase tracking-[0.22em] text-film-muted"
                >
                  <span>{item}</span>
                  <span className="h-1 w-1 rounded-full bg-film-accent/70" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
