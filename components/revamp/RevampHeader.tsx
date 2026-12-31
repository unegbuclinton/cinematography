"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, MessageCircle, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SiteSettings } from "@/lib/portfolio-data";
import { buildWhatsAppUrl } from "@/lib/video";

const navItems = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/#about" },
];

export default function RevampHeader({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    settings.whatsappMessage,
  );

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-film-bg/90 backdrop-blur-md border-b border-film-border py-3.5"
            : "bg-transparent py-5 md:py-7"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="group flex items-baseline gap-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-film-accent rounded-sm"
          >
            <span className="font-editorial text-2xl sm:text-[26px] tracking-tight text-film-ink group-hover:text-film-accent-soft transition-colors">
              {settings.name}
            </span>
            <span className="hidden lg:inline-block font-mono text-[10px] uppercase tracking-[0.22em] text-film-muted">
              {settings.location} · Video &amp; Editing
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8"
          >
            <div className="flex items-center gap-7">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm text-film-secondary hover:text-film-ink transition-colors focus:outline-none focus-visible:text-film-accent-soft"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full bg-film-ink px-5 py-2.5 text-xs font-mono uppercase tracking-[0.16em] text-film-bg font-semibold hover:bg-film-accent hover:text-film-bg transition-colors"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </nav>

          <div className="flex items-center gap-2 md:hidden">
            <Link
              href="/#contact"
              className="rounded-full bg-film-ink px-3.5 py-2 text-[11px] font-mono uppercase tracking-[0.14em] text-film-bg font-semibold"
            >
              Book
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={mobileOpen}
              className="p-2 rounded-full border border-film-border bg-film-surface text-film-ink hover:border-film-border-strong transition-colors"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-30 bg-film-bg/98 backdrop-blur-xl md:hidden flex flex-col justify-between px-6 pt-28 pb-10"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-film-muted mb-6">
                Explore
              </span>
              {navItems.map((item, idx) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-baseline justify-between py-4 border-b border-film-border text-film-ink hover:text-film-accent-soft transition-colors"
                >
                  <span className="font-editorial text-4xl">{item.label}</span>
                  <span className="font-mono text-xs text-film-muted">
                    0{idx + 1}
                  </span>
                </Link>
              ))}
              <div className="mt-8 flex flex-col gap-3">
                <Link
                  href="/#contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-film-accent px-6 py-4 font-mono text-xs uppercase tracking-[0.18em] text-film-bg font-semibold"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-film-border px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-film-ink"
                >
                  <MessageCircle className="w-4 h-4 text-film-accent" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </nav>

            <div className="flex flex-col gap-1.5 border-t border-film-border pt-6 font-mono text-xs text-film-muted">
              <span className="text-film-ink">{settings.contactEmail}</span>
              <span>{settings.location}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
