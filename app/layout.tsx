import type { Metadata } from "next";
import {
  Instrument_Serif,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import MotionProvider from "@/components/providers/MotionProvider";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-editorial",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kamsonondi.com"),
  title: {
    default: "Kamsochukwu Nnodi — Video Editor & Mobile Videographer",
    template: "%s — Kamsochukwu Nnodi",
  },
  description:
    "Mobile videography and intentional video editing for brands, creators, events, and personal stories — based in Lagos, Nigeria, available remotely worldwide.",
  keywords: [
    "Video Editor",
    "Mobile Videographer",
    "Visual Storyteller",
    "Lagos Video Editor",
    "Nigerian Video Editor",
    "Short-Form Video Editing",
    "Brand Reels",
    "Kamsochukwu Nnodi",
  ],
  authors: [{ name: "Kamsochukwu Nnodi" }],
  openGraph: {
    title: "Kamsochukwu Nnodi — Video Editor & Mobile Videographer",
    description:
      "Every moment has a story. I make it worth watching. Mobile videography & video editing portfolio.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${jakarta.variable} ${mono.variable}`}
    >
      <body className="bg-film-bg text-film-ink antialiased font-sans selection:bg-film-accent selection:text-film-bg min-h-screen flex flex-col">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
