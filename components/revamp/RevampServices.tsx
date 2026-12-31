"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { revampServices } from "@/data/revamp";

export default function RevampServices() {
  return (
    <section
      id="services"
      className="scroll-mt-24 py-24 md:py-32 border-b border-film-border bg-film-surface/35"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col gap-14 md:gap-16">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 flex flex-col gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-film-accent">
              Services
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl text-film-ink leading-[1.03]">
              Clear ways we can{" "}
              <span className="italic text-film-secondary">work together.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm sm:text-base text-film-secondary font-light leading-relaxed lg:ml-auto max-w-[44ch]">
              Whether you need someone on location with a sharp eye, an editor
              to rescue raw footage, or full short-form production from idea to
              export — every scope is tailored to the project.
            </p>
          </div>
        </div>

        {/* Editorial Ledger Rows */}
        <div className="divide-y divide-film-border border-y border-film-border">
          {revampServices.map((service, idx) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.45,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="py-10 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Index + Service Title */}
              <div className="lg:col-span-4 flex flex-col gap-2">
                <span className="font-mono text-xs text-film-accent tracking-[0.2em]">
                  {service.number}
                </span>
                <h3 className="font-editorial text-3xl sm:text-4xl text-film-ink leading-tight">
                  {service.title}
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-film-muted">
                  {service.subtitle}
                </span>
              </div>

              {/* Overview + Problem Solved */}
              <div className="lg:col-span-4 flex flex-col gap-4">
                <p className="text-sm sm:text-base text-film-ink/90 font-light leading-relaxed">
                  {service.summary}
                </p>
                <div className="rounded-lg border border-film-border bg-film-bg/70 p-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-film-muted block mb-1.5">
                    Why It Helps
                  </span>
                  <p className="text-xs sm:text-sm text-film-secondary leading-relaxed">
                    {service.problemSolved}
                  </p>
                </div>
              </div>

              {/* Deliverables + Workflow Note */}
              <div className="lg:col-span-4 flex flex-col gap-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-film-muted">
                  What You Get
                </span>
                <ul className="flex flex-col gap-2.5">
                  {service.whatYouGet.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-film-secondary font-light leading-relaxed"
                    >
                      <Check className="w-4 h-4 text-film-accent shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-film-muted pt-2 border-t border-film-border/80 leading-relaxed">
                  {service.workflowNote}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Plain CTA Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <p className="text-sm text-film-secondary font-light">
            Not sure whether you need filming, editing, or both? Share your
            idea and I&apos;ll help you scope the simplest path.
          </p>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-film-accent-soft hover:text-film-ink transition-colors shrink-0"
          >
            <span>Discuss Your Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
