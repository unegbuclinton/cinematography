"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
} from "lucide-react";
import { SiteSettings } from "@/lib/portfolio-data";
import { buildWhatsAppUrl } from "@/lib/video";

const serviceChoices = [
  "Mobile Videography",
  "Video Editing",
  "Creative Content Production",
  "Not sure yet",
];

export default function RevampContact({
  settings,
}: {
  settings: SiteSettings;
}) {
  const [copied, setCopied] = useState(false);
  const [selectedService, setSelectedService] = useState(serviceChoices[1]);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [details, setDetails] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  const hasCustomWhatsApp = Boolean(settings.whatsappNumber?.trim());
  const whatsappDisplay = hasCustomWhatsApp
    ? settings.whatsappNumber
    : "+234 800 000 0000 [Set in /admin]";

  const directWhatsAppHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    settings.whatsappMessage,
  );

  const copyEmail = () => {
    navigator.clipboard.writeText(settings.contactEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const composeInquiryText = () =>
    [
      `Hi ${settings.name.split(" ")[0]},`,
      "",
      `Name: ${name || "Not provided"}`,
      `Contact: ${contact || "Not provided"}`,
      `Service: ${selectedService}`,
      "",
      `Project Details:`,
      details || "I'd love to discuss an upcoming video project.",
    ].join("\n");

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const url = buildWhatsAppUrl(settings.whatsappNumber, composeInquiryText());
    window.open(url, "_blank", "noopener,noreferrer");
    setFeedback("Opened your project brief in WhatsApp.");
  };

  const handleSendEmail = () => {
    const subject = encodeURIComponent(
      `Project Inquiry (${selectedService}) — ${name || "New Client"}`,
    );
    const body = encodeURIComponent(composeInquiryText());
    window.location.href = `mailto:${settings.contactEmail}?subject=${subject}&body=${body}`;
    setFeedback("Opened your project brief in your email app.");
  };

  const socials = [
    settings.instagramUrl
      ? { name: "Instagram", url: settings.instagramUrl }
      : null,
    settings.youtubeUrl ? { name: "YouTube", url: settings.youtubeUrl } : null,
    settings.tiktokUrl ? { name: "TikTok", url: settings.tiktokUrl } : null,
  ].filter(Boolean) as { name: string; url: string }[];

  return (
    <section id="contact" className="scroll-mt-24 py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: Warm Invitation & Direct Email / WhatsApp Channels */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-film-accent">
              Start a Conversation
            </span>
            <h2 className="font-editorial text-4xl sm:text-6xl text-film-ink leading-[1.0]">
              Have a story{" "}
              <span className="italic text-film-accent-soft">
                worth telling?
              </span>
            </h2>
            <p className="text-sm sm:text-base text-film-secondary font-light leading-relaxed max-w-[44ch]">
              Reach out directly on WhatsApp or by email — whether it&apos;s raw
              footage waiting for a strong edit, an upcoming event in Lagos, or
              a brand story you want to bring to life.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {/* WhatsApp Direct */}
            <a
              href={directWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-xl border border-film-border bg-film-surface p-4 hover:border-film-accent transition-colors"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="p-2.5 rounded-lg bg-film-elevated text-film-accent">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-film-muted">
                    WhatsApp · Fastest Reply
                  </div>
                  <div className="text-sm text-film-ink truncate">
                    {whatsappDisplay}
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-film-muted group-hover:text-film-accent transition-colors shrink-0" />
            </a>

            {/* Email with One-Click Copy */}
            <div className="flex items-center justify-between gap-3 rounded-xl border border-film-border bg-film-surface p-4">
              <a
                href={`mailto:${settings.contactEmail}`}
                className="flex items-center gap-3.5 min-w-0 group"
              >
                <div className="p-2.5 rounded-lg bg-film-elevated text-film-accent">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-film-muted">
                    Email
                  </div>
                  <div className="text-sm text-film-ink group-hover:text-film-accent-soft transition-colors truncate">
                    {settings.contactEmail}
                  </div>
                </div>
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 rounded-lg border border-film-border bg-film-elevated px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-film-secondary hover:text-film-ink hover:border-film-border-strong transition-colors shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {socials.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-2">
                {socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-film-border bg-film-surface px-4 py-2 font-mono text-[11px] text-film-secondary hover:border-film-border-strong hover:text-film-ink transition-colors"
                  >
                    <span>{s.name}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-65" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Simple Enquiry Form with Instant WhatsApp + Email Delivery */}
        <div className="lg:col-span-7 rounded-2xl border border-film-border bg-film-surface/80 p-6 sm:p-9">
          <form onSubmit={handleSendWhatsApp} className="flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-name"
                  className="font-mono text-[11px] uppercase tracking-[0.18em] text-film-secondary"
                >
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Tunde Adeyemi"
                  className="rounded-lg border border-film-border bg-film-bg px-4 py-3 text-sm text-film-ink placeholder:text-film-muted focus:border-film-accent focus:outline-none transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-handle"
                  className="font-mono text-[11px] uppercase tracking-[0.18em] text-film-secondary"
                >
                  Email or WhatsApp *
                </label>
                <input
                  id="contact-handle"
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="you@email.com or +234..."
                  className="rounded-lg border border-film-border bg-film-bg px-4 py-3 text-sm text-film-ink placeholder:text-film-muted focus:border-film-accent focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-film-secondary">
                What do you need help with?
              </span>
              <div className="flex flex-wrap gap-2">
                {serviceChoices.map((choice) => {
                  const active = selectedService === choice;
                  return (
                    <button
                      key={choice}
                      type="button"
                      onClick={() => setSelectedService(choice)}
                      className={`rounded-full px-4 py-2 text-xs font-mono transition-colors border ${
                        active
                          ? "bg-film-accent text-film-bg border-film-accent font-semibold"
                          : "bg-film-bg text-film-secondary border-film-border hover:border-film-border-strong hover:text-film-ink"
                      }`}
                    >
                      {choice}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="contact-details"
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-film-secondary"
              >
                Tell me about your project *
              </label>
              <textarea
                id="contact-details"
                required
                rows={4}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="What are we filming or editing, when do you need it, and where will it be shared?"
                className="rounded-lg border border-film-border bg-film-bg px-4 py-3 text-sm text-film-ink placeholder:text-film-muted focus:border-film-accent focus:outline-none transition-colors resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-film-ink px-6 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-film-bg font-semibold hover:bg-film-accent transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Send via WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={handleSendEmail}
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-film-border-strong bg-film-bg px-6 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-film-ink hover:border-film-accent hover:text-film-accent-soft transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Send via Email</span>
              </button>
            </div>

            {feedback && (
              <p className="font-mono text-xs text-film-accent-soft">
                {feedback}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
