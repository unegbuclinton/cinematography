export type VideoProvider = "direct" | "youtube" | "vimeo" | "gdrive";

export interface ParsedVideoSource {
  provider: VideoProvider;
  embedUrl: string;
  originalUrl: string;
  autoPosterUrl?: string;
  suggestedAspect?: "9:16" | "16:9";
  label: string;
}

export function parseVideoUrl(rawUrl: string): ParsedVideoSource {
  const url = (rawUrl || "").trim();
  if (!url) {
    return {
      provider: "direct",
      embedUrl: "",
      originalUrl: "",
      label: "Direct Video",
    };
  }

  // YouTube Shorts
  const ytShorts = url.match(
    /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
  );
  if (ytShorts?.[1]) {
    const id = ytShorts[1];
    return {
      provider: "youtube",
      embedUrl: `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&playsinline=1`,
      originalUrl: url,
      autoPosterUrl: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      suggestedAspect: "9:16",
      label: "YouTube Shorts",
    };
  }

  // Standard YouTube / youtu.be / embed
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|v\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
  );
  if (ytMatch?.[1]) {
    const id = ytMatch[1];
    return {
      provider: "youtube",
      embedUrl: `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&playsinline=1`,
      originalUrl: url,
      autoPosterUrl: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      suggestedAspect: "16:9",
      label: "YouTube",
    };
  }

  // Vimeo
  const vimeoMatch = url.match(
    /(?:vimeo\.com\/(?:video\/|channels\/[^/]+\/|groups\/[^/]+\/videos\/)?|player\.vimeo\.com\/video\/)(\d+)/,
  );
  if (vimeoMatch?.[1]) {
    const id = vimeoMatch[1];
    return {
      provider: "vimeo",
      embedUrl: `https://player.vimeo.com/video/${id}?title=0&byline=0&portrait=0`,
      originalUrl: url,
      suggestedAspect: "16:9",
      label: "Vimeo",
    };
  }

  // Google Drive shared file link
  const driveMatch = url.match(
    /drive\.google\.com\/(?:file\/d\/|open\?id=)([a-zA-Z0-9_-]+)/,
  );
  if (driveMatch?.[1]) {
    const id = driveMatch[1];
    return {
      provider: "gdrive",
      embedUrl: `https://drive.google.com/file/d/${id}/preview`,
      originalUrl: url,
      autoPosterUrl: `https://drive.google.com/thumbnail?id=${id}&sz=w1000`,
      label: "Google Drive",
    };
  }

  // Direct video file or local path
  return {
    provider: "direct",
    embedUrl: url,
    originalUrl: url,
    label: "Direct Video",
  };
}

export function resolvePosterUrl(posterUrl: string, videoUrl: string): string {
  if (posterUrl && posterUrl.trim().length > 0) {
    return posterUrl.trim();
  }
  const parsed = parseVideoUrl(videoUrl);
  return parsed.autoPosterUrl || "/posters/joej-poster.jpg";
}

export function sanitizeWhatsAppDigits(input: string): string {
  const digits = (input || "").replace(/\D/g, "");
  // Convert Nigerian local 080... format cleanly to 23480...
  if (digits.length === 11 && digits.startsWith("0")) {
    return `234${digits.slice(1)}`;
  }
  return digits;
}

export function buildWhatsAppUrl(number: string, message?: string): string {
  const digits = sanitizeWhatsAppDigits(number);
  const target = digits || "2348000000000";
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${target}${text}`;
}

export function slugifyTitle(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
