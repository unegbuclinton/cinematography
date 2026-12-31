"use client";

import React from "react";
import Image from "next/image";
import { Film } from "lucide-react";

interface MediaImageProps {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

/**
 * Uses Next/Image for local public assets, native <img> for external URLs or
 * uploaded data URLs, and a calm editorial fallback when no poster is set yet.
 */
export default function MediaImage({
  src,
  alt,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  className = "",
}: MediaImageProps) {
  const safeSrc = src?.trim() || "";

  if (!safeSrc) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-film-elevated via-film-surface to-film-bg p-6 text-center"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-film-border bg-film-bg/70 text-film-accent">
          <Film className="h-5 w-5" />
        </div>
        <span className="max-w-[20ch] font-editorial text-xl leading-snug text-film-secondary">
          {alt}
        </span>
      </div>
    );
  }

  const isLocal = safeSrc.startsWith("/");

  if (isLocal) {
    return (
      <Image
        src={safeSrc}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={className}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={safeSrc}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={`absolute inset-0 h-full w-full ${className}`}
    />
  );
}
