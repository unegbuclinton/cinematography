"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { SiteSettings } from "@/lib/portfolio-data";

export default function RevampFooter({ settings }: { settings: SiteSettings }) {
  const [lagosTime, setLagosTime] = useState("");

  useEffect(() => {
    const tick = () => {
      setLagosTime(
        new Date().toLocaleTimeString("en-GB", {
          timeZone: "Africa/Lagos",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }),
      );
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="border-t border-film-border bg-film-surface/40">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex flex-col gap-1">
          <span className="font-editorial text-2xl text-film-ink">
            {settings.name}
          </span>
          <span className="font-mono text-[11px] text-film-muted">
            {settings.role} · {settings.location}
            {lagosTime ? ` · ${lagosTime} WAT` : ""}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-6 font-mono text-[11px] uppercase tracking-[0.16em] text-film-muted">
          <Link href="/#work" className="hover:text-film-ink transition-colors">
            Work
          </Link>
          <Link
            href="/#services"
            className="hover:text-film-ink transition-colors"
          >
            Services
          </Link>
          <Link
            href="/#process"
            className="hover:text-film-ink transition-colors"
          >
            Process
          </Link>
          <Link
            href="/#about"
            className="hover:text-film-ink transition-colors"
          >
            About
          </Link>
          <Link
            href="/admin"
            className="text-film-muted/70 hover:text-film-accent-soft transition-colors"
          >
            Admin
          </Link>
          <span className="text-film-muted/60">
            © {new Date().getFullYear()}
          </span>
        </div>
      </div>
    </footer>
  );
}
