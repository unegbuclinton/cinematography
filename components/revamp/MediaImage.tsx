"use client";

import React from "react";
import Image from "next/image";

interface MediaImageProps {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

/**
 * Uses Next/Image for local public assets and native <img> for arbitrary
 * external URLs pasted in /admin (YouTube, Vimeo, Drive, Cloudinary, etc.)
 * so user-supplied thumbnails never fail due to remote hostname restrictions.
 */
export default function MediaImage({
  src,
  alt,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  className = "",
}: MediaImageProps) {
  const safeSrc = src?.trim() || "/posters/joej-poster.jpg";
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
