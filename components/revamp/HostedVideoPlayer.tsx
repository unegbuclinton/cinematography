"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Maximize,
  Minimize,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import { AspectRatioOption } from "@/lib/portfolio-data";
import { parseVideoUrl } from "@/lib/video";
import { formatTimecode } from "@/lib/utils";
import MediaImage from "@/components/revamp/MediaImage";

interface HostedVideoPlayerProps {
  videoUrl: string;
  posterUrl: string;
  title: string;
  aspectRatio: AspectRatioOption;
  autoPlay?: boolean;
  className?: string;
}

export default function HostedVideoPlayer({
  videoUrl,
  posterUrl,
  title,
  aspectRatio,
  autoPlay = false,
  className = "",
}: HostedVideoPlayerProps) {
  const parsed = parseVideoUrl(videoUrl);
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [embedStarted, setEmbedStarted] = useState(autoPlay);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    setEmbedStarted(autoPlay);
    setIsPlaying(autoPlay);
    setCurrentTime(0);
    setDuration(0);
  }, [videoUrl, autoPlay]);

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  const containerSizing =
    aspectRatio === "9:16"
      ? "max-w-[360px] aspect-[9/16]"
      : aspectRatio === "4:3"
        ? "max-w-[600px] aspect-[4/3]"
        : aspectRatio === "1:1"
          ? "max-w-[480px] aspect-square"
          : "w-full aspect-video";

  // External link (e.g. Instagram /share/... or short TikTok URL that cannot be iframed)
  if (parsed.provider === "external") {
    return (
      <div
        className={`relative w-full overflow-hidden rounded-xl bg-black border border-film-border/80 ${containerSizing} ${className}`}
      >
        <MediaImage
          src={posterUrl}
          alt={title}
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/45 flex flex-col items-center justify-center gap-4 p-6 text-center">
          <a
            href={parsed.originalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-film-ink px-6 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-film-bg font-semibold hover:bg-film-accent transition-colors shadow-2xl"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Watch on {parsed.label.replace(" Link", "")}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/70">
            Opens externally in a new tab
          </span>
        </div>
      </div>
    );
  }

  // Hosted embed player (YouTube, YouTube Shorts, Vimeo, Google Drive, Instagram Reel, TikTok)
  if (parsed.provider !== "direct") {
    const iframeSrc =
      parsed.provider === "youtube" || parsed.provider === "vimeo"
        ? `${parsed.embedUrl}&autoplay=1`
        : parsed.embedUrl;

    return (
      <div className={`flex flex-col items-center gap-2.5 w-full ${containerSizing} ${className}`}>
        <div className="relative h-full w-full overflow-hidden rounded-xl bg-black border border-film-border/80">
          {embedStarted ? (
            <iframe
              src={iframeSrc}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
              className="h-full w-full border-0"
            />
          ) : (
            <button
              type="button"
              onClick={() => setEmbedStarted(true)}
              aria-label={`Play ${title} (${parsed.label})`}
              className="group relative h-full w-full focus:outline-none"
            >
              <MediaImage
                src={posterUrl}
                alt={title}
                priority
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-black/35 group-hover:bg-black/20 transition-colors flex flex-col items-center justify-center gap-3">
                <span className="h-16 w-16 rounded-full bg-film-bg/85 border border-white/25 flex items-center justify-center text-film-ink group-hover:bg-film-accent group-hover:text-film-bg group-hover:border-film-accent transition-all shadow-xl">
                  <Play className="w-6 h-6 ml-0.5 fill-current" />
                </span>
                <span className="rounded-full bg-black/65 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/85">
                  Play via {parsed.label}
                </span>
              </div>
            </button>
          )}
        </div>

        {(parsed.provider === "instagram" || parsed.provider === "tiktok") && (
          <a
            href={parsed.originalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-film-muted hover:text-film-accent-soft transition-colors"
          >
            <span>Open directly on {parsed.label.split(" ")[0]}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    );
  }

  // Direct MP4 / local video player
  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused || v.ended) {
      if (v.ended) v.currentTime = 0;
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

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const t = parseFloat(e.target.value);
    setCurrentTime(t);
    if (videoRef.current) videoRef.current.currentTime = t;
  };

  const toggleFullscreen = async () => {
    if (!frameRef.current) return;
    if (!document.fullscreenElement) {
      await frameRef.current.requestFullscreen().catch(() => {});
    } else {
      await document.exitFullscreen().catch(() => {});
    }
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      ref={frameRef}
      className={`relative w-full overflow-hidden rounded-xl bg-black border border-film-border/80 ${containerSizing} ${className}`}
    >
      <video
        ref={videoRef}
        key={videoUrl}
        src={videoUrl}
        poster={posterUrl || undefined}
        autoPlay={autoPlay}
        playsInline
        muted={isMuted}
        preload="metadata"
        onClick={togglePlay}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onLoadedMetadata={() => {
          if (videoRef.current) setDuration(videoRef.current.duration);
        }}
        onTimeUpdate={() => {
          if (videoRef.current) setCurrentTime(videoRef.current.currentTime);
        }}
        onEnded={() => setIsPlaying(false)}
        className={`h-full w-full cursor-pointer ${
          aspectRatio === "4:3" ? "object-cover" : "object-contain"
        }`}
      />

      {!isPlaying && currentTime === 0 && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={`Play ${title}`}
          className="absolute inset-0 flex items-center justify-center bg-black/25 hover:bg-black/15 transition-colors"
        >
          <span className="h-16 w-16 rounded-full bg-film-bg/85 border border-white/25 flex items-center justify-center text-film-ink hover:bg-film-accent hover:text-film-bg hover:border-film-accent transition-colors shadow-xl">
            <Play className="w-6 h-6 ml-0.5 fill-current" />
          </span>
        </button>
      )}

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent px-3.5 pt-8 pb-3 flex flex-col gap-2">
        <div className="relative h-4 flex items-center">
          <div className="w-full h-1 rounded-full bg-white/25 overflow-hidden">
            <div
              className="h-full bg-film-accent transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
          <input
            type="range"
            min={0}
            max={duration || 1}
            step={0.1}
            value={currentTime}
            onChange={handleSeek}
            aria-label="Seek video"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
        </div>

        <div className="flex items-center justify-between text-white">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause video" : "Play video"}
              className="p-1.5 rounded-full bg-white/10 hover:bg-film-accent hover:text-film-bg transition-colors"
            >
              {isPlaying ? (
                <Pause className="w-3.5 h-3.5 fill-current" />
              ) : (
                <Play className="w-3.5 h-3.5 fill-current" />
              )}
            </button>
            <span className="font-mono text-[11px] tabular-nums text-white/85">
              {formatTimecode(currentTime)} / {formatTimecode(duration)}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute video" : "Mute video"}
              className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              {isMuted ? (
                <VolumeX className="w-3.5 h-3.5" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              {isFullscreen ? (
                <Minimize className="w-3.5 h-3.5" />
              ) : (
                <Maximize className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
