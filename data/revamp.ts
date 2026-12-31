export type RevampCategory =
  | "Brand & Business"
  | "Creative Edits"
  | "Personal Storytelling";

export interface RevampStill {
  url: string;
  caption: string;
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
        name: "TikTok",
        handle: "@kamsonondi",
        url: "https://tiktok.com",
      },
    ],
  },
};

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
