export type RevampCategory =
  | "Brand & Business"
  | "Creative Edits"
  | "Personal Storytelling";

export interface RevampStill {
  url: string;
  caption: string;
}

export interface RevampProject {
  id: string;
  slug: string;
  indexLabel: string;
  title: string;
  client: string;
  category: RevampCategory;
  year: string;
  duration: string;
  /** Visual container ratio matching the actual video framing without distortion */
  displayRatio: "9:16" | "4:3";
  formatLabel: string;
  contribution: string[];
  summary: string;
  story: string;
  editFocus: string[];
  videoUrl: string;
  posterUrl: string;
  stills: RevampStill[];
  credits: { role: string; name: string }[];
  featuredInHero?: boolean;
}

export interface RevampService {
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  whatYouGet: string[];
  problemSolved: string;
  workflowNote: string;
}

export interface RevampProcessStep {
  step: string;
  title: string;
  headline: string;
  description: string;
  deliverable: string;
}

export interface RevampCraftPrinciple {
  number: string;
  title: string;
  description: string;
}

export const revampProfile = {
  name: "Kamsochukwu Nnodi",
  shortName: "Kamsochukwu",
  role: "Video Editor & Mobile Videographer",
  location: "Lagos, Nigeria",
  availability: "Available for Remote Editing & Lagos Shoots",
  heroHeadlineLine1: "Every moment has a story.",
  heroHeadlineLine2: "I make it worth watching.",
  heroSubcopy:
    "Mobile videography and intentional video editing for brands, creators, events, and everyday stories — crafted with clean pacing, sharp sound, and visual clarity.",
  statement:
    "A good edit doesn’t just show you what happened. It makes you feel why it mattered.",
  portraitUrl: "/images/profile-img.jpeg",
  bioParagraphs: [
    "Hi, I’m Kamsochukwu — a video editor and mobile videographer based in Lagos who genuinely enjoys turning a pile of raw clips into something that actually feels like a story.",
    "Whether it’s a talking-head video, social media content, a podcast, a brand showcase, or a personal moment worth remembering, I focus on making every cut, transition, sound, and frame serve the story.",
    "I care deeply about the small details that make people keep watching: the exact timing of a cut, the right sound texture, a well-placed caption, a deliberate shift in pacing, or that one visual beat that makes everything click.",
    "My approach is simple: make it look good, make it feel good, and most importantly, make it make sense.",
  ],
  contact: {
    email: "kamso@kamsonondi.com",
    emailIsPlaceholder: false,
    // Marked clearly as placeholder until verified WhatsApp number is provided
    whatsappDisplay: "+234 800 000 0000 [Placeholder]",
    whatsappUrl:
      "https://wa.me/2348000000000?text=Hi%20Kamsochukwu%2C%20I%27d%20love%20to%20discuss%20a%20video%20project.",
    whatsappIsPlaceholder: true,
    instagramHandle: "@kamsonondi",
    instagramUrl: "https://instagram.com",
    socials: [
      {
        name: "Instagram",
        handle: "@kamsonondi",
        url: "https://instagram.com",
      },
      {
        name: "YouTube",
        handle: "Kamsochukwu Nnodi",
        url: "https://youtube.com",
      },
      {
        name: "Vimeo",
        handle: "vimeo.com/kamsonondi",
        url: "https://vimeo.com",
      },
    ],
  },
};

export const revampProjects: RevampProject[] = [
  {
    id: "rev-1",
    slug: "joe-j-luxury-vehicles",
    indexLabel: "01",
    title: "Joe J Luxury Vehicles",
    client: "Joe J Luxury Vehicles Services Ltd",
    category: "Brand & Business",
    year: "2024",
    duration: "00:18",
    displayRatio: "9:16",
    formatLabel: "9:16 Vertical",
    contribution: ["Video Editing", "Visual Pacing", "Transition Treatment"],
    summary:
      "A punchy vertical brand showcase built to give luxury vehicle listings presence, rhythm, and instant thumb-stopping clarity on social feeds.",
    story:
      "Automotive content on social media lives or dies in the first two seconds. This cut pairs confident exterior framing with tight cabin detail shots, rhythmic transitions, and tactile chromatic hits so viewers immediately sense quality without needing a voiceover or heavy text overlays.",
    editFocus: [
      "Beat-driven pacing calibrated for short-form retention",
      "Exterior-to-interior visual rhythm highlighting cabin details",
      "Stylized transition accents without overwhelming the subject",
    ],
    videoUrl: "/videos/video-two.mp4",
    posterUrl: "/posters/joej-poster.jpg",
    stills: [
      {
        url: "/posters/joej-still-1.jpg",
        caption: "Cabin detail framing — center console and finish highlights",
      },
      {
        url: "/posters/joej-still-2.jpg",
        caption: "Chromatic transition beat linking interior sequences",
      },
    ],
    credits: [
      { role: "Client", name: "Joe J Luxury Vehicles Services Limited" },
      { role: "Video Editing & Treatment", name: "Kamsochukwu Nnodi" },
    ],
    featuredInHero: true,
  },
  {
    id: "rev-2",
    slug: "best-year-behind-a-lens-fireguy",
    indexLabel: "02",
    title: "Best Year Behind a Lens: Fireguy",
    client: "Personal Creative Reel",
    category: "Creative Edits",
    year: "2024",
    duration: "00:27",
    displayRatio: "9:16",
    formatLabel: "9:16 Vertical",
    contribution: ["Creative Direction", "Video Editing", "Match-Cut Transitions"],
    summary:
      "A fast, personality-led vertical transition edit demonstrating how deliberate cut timing and physical match-cuts turn everyday mobile clips into a cohesive reel.",
    story:
      "Built as a personal creative piece, this edit focuses on energy, timing, and continuity. Hand-wipe transitions, crisp beat locks, and rapid mood shifts keep the viewer hooked from start to finish — proving that strong storytelling comes from the edit, not an oversized gear truck.",
    editFocus: [
      "In-camera and post-production hand-wipe match cuts",
      "Tight audio-visual sync driving momentum across every beat",
      "Native 9:16 framing built specifically for mobile screens",
    ],
    videoUrl: "/videos/video-one.mp4",
    posterUrl: "/posters/fireguy-poster.jpg",
    stills: [
      {
        url: "/posters/fireguy-still-1.jpg",
        caption: "Close-up beat cut inside the transition sequence",
      },
    ],
    credits: [
      { role: "Creator & Editor", name: "Kamsochukwu Nnodi" },
      { role: "Format", name: "Mobile Short-Form Edit" },
    ],
  },
  {
    id: "rev-3",
    slug: "a-moment-in-time-us",
    indexLabel: "03",
    title: "A Moment in Time: Us",
    client: "Personal Storytelling",
    category: "Personal Storytelling",
    year: "2024",
    duration: "00:21",
    displayRatio: "4:3",
    formatLabel: "4:3 Intimate",
    contribution: ["Mobile Capture", "Editing", "Pacing & Captions"],
    summary:
      "An unscripted, warm lifestyle vignette capturing genuine laughter and presence — edited with restraint so the emotion stays front and center.",
    story:
      "Not every story needs flashy effects. Sometimes the strongest edit knows when to step back and let real human chemistry breathe. Shot candidly on mobile and shaped with gentle pacing and subtle lyric/caption placement, this piece turns a simple car ride into a keepsake.",
    editFocus: [
      "Restrained cut rhythm that preserves natural emotion",
      "Minimal, well-timed typography that supports the audio",
      "Warm, cohesive visual feel across candid handheld footage",
    ],
    videoUrl: "/videos/video-three.mp4",
    posterUrl: "/posters/moment-poster.jpg",
    stills: [
      {
        url: "/posters/moment-still-1.jpg",
        caption: "Candid rhythm — letting unscripted moments carry the frame",
      },
    ],
    credits: [
      { role: "Mobile Videography & Edit", name: "Kamsochukwu Nnodi" },
      { role: "Category", name: "Personal Storytelling / Lifestyle" },
    ],
  },
];

export const revampCategories: ("All" | RevampCategory)[] = [
  "All",
  "Brand & Business",
  "Creative Edits",
  "Personal Storytelling",
];

export const revampServices: RevampService[] = [
  {
    number: "01",
    title: "Mobile Videography",
    subtitle: "Agile on-location filming in Lagos",
    summary:
      "Intentional, unobtrusive filming for events, brand days, lifestyle moments, and behind-the-scenes stories — captured cleanly on mobile without slowing the room down.",
    whatYouGet: [
      "Planned shot coverage tailored to how the footage will be watched",
      "Natural, well-composed clips of real reactions, spaces, and details",
      "Fast turnaround ready for social feeds, recaps, or full post-production",
    ],
    problemSolved:
      "You get polished, story-ready video coverage without the friction, setup delays, or awkwardness of a heavy film crew.",
    workflowNote:
      "Available on location in Lagos, Nigeria — ideal for events, businesses, creators, and personal milestones.",
  },
  {
    number: "02",
    title: "Video Editing",
    subtitle: "Remote post-production worldwide",
    summary:
      "Already have raw clips sitting in folders? I transform talking-head videos, podcasts, event footage, and brand reels into clear, engaging edits people watch to the end.",
    whatYouGet: [
      "Tight story structure and intentional cut pacing",
      "Clean audio balancing, music selection, and subtle sound design",
      "Readable, well-timed captions, transitions, and cohesive color feel",
    ],
    problemSolved:
      "Removes hours of overwhelming timeline work and turns scattered footage into a video with clear flow and purpose.",
    workflowNote:
      "Send your raw clips from anywhere — we align on tone and reference, cut a first pass, refine together, and export ready-to-post.",
  },
  {
    number: "03",
    title: "Creative Content Production",
    subtitle: "From raw concept to finished vertical reel",
    summary:
      "End-to-end short-form storytelling for brands, founders, and creators who want consistent, watchable visual content built natively for modern platforms.",
    whatYouGet: [
      "Creative angle, hook structure, and visual treatment before filming",
      "Mobile capture and full post-production handled by one cohesive eye",
      "Platform-ready exports formatted cleanly for Instagram, TikTok, and YouTube Shorts",
    ],
    problemSolved:
      "Bridges the gap between having an idea and publishing content that actually looks considered, human, and on-brand.",
    workflowNote:
      "Best suited for launches, brand spotlights, recurring creator content, and campaign reels.",
  },
];

export const revampProcess: RevampProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    headline: "Start with the story, not the timeline.",
    description:
      "We talk through your goal, your audience, where the video will live, and what you want viewers to feel or do after watching.",
    deliverable: "Clear creative brief & objective",
  },
  {
    step: "02",
    title: "Plan",
    headline: "Shape the direction before a frame is cut.",
    description:
      "We align on visual references, pacing, key moments to highlight, and filming requirements — whether I am shooting on location or receiving your raw footage.",
    deliverable: "Shot list, structure & visual direction",
  },
  {
    step: "03",
    title: "Capture",
    headline: "Film with the final edit already in mind.",
    description:
      "For mobile videography bookings, I capture clean, expressive footage with framing, movement, and transitions designed to cut together effortlessly.",
    deliverable: "Organized raw footage & authentic moments",
  },
  {
    step: "04",
    title: "Edit",
    headline: "Where rhythm, sound, and clarity come alive.",
    description:
      "I assemble the narrative arc, tighten the pacing, layer music and sound effects, craft clean captions, and refine the visual tone until every frame earns its place.",
    deliverable: "Review cut & collaborative polish",
  },
  {
    step: "05",
    title: "Deliver",
    headline: "Exported clean and ready to publish.",
    description:
      "You receive crisp final exports tailored to the exact aspect ratios and platforms you need — ready to share without quality loss or last-minute cropping.",
    deliverable: "Platform-ready final video files",
  },
];

export const revampCraftPrinciples: RevampCraftPrinciple[] = [
  {
    number: "01",
    title: "Story Before Effects",
    description:
      "Every transition, caption, and sound effect exists to clarify the message or heighten emotion — never to distract from it.",
  },
  {
    number: "02",
    title: "Native Framing, Zero Distortion",
    description:
      "Vertical mobile reels, classic 4:3 moments, and widescreen cuts are each composed and delivered in the ratio they belong in.",
  },
  {
    number: "03",
    title: "Obsessive Micro-Timing",
    description:
      "Good edits feel effortless because the cut lands on the exact breath, movement, or beat that keeps viewers watching.",
  },
  {
    number: "04",
    title: "Calm, Direct Collaboration",
    description:
      "You work directly with the person filming and editing your story — clear communication, zero agency layers, reliable delivery.",
  },
];

export function getRevampProjectBySlug(slug: string): RevampProject | undefined {
  return revampProjects.find((p) => p.slug === slug);
}

export function getNextRevampProject(currentSlug: string): RevampProject {
  const idx = revampProjects.findIndex((p) => p.slug === currentSlug);
  if (idx === -1 || idx === revampProjects.length - 1) {
    return revampProjects[0];
  }
  return revampProjects[idx + 1];
}
