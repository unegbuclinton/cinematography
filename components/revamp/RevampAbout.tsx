"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { revampCraftPrinciples, revampProfile } from "@/data/revamp";

export default function RevampAbout() {
  return (
    <section
      id="about"
      className="scroll-mt-24 py-24 md:py-32 border-b border-film-border bg-film-surface/30"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col gap-20 md:gap-28">
        {/* Personal Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Authentic Portrait in True Warm Colour */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col gap-3.5"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-film-border-strong bg-film-elevated">
              <Image
                src={revampProfile.portraitUrl}
                alt={revampProfile.name}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-film-bg/85 via-film-bg/20 to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <div>
                  <div className="font-editorial text-2xl text-film-ink leading-none">
                    {revampProfile.name}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-film-secondary mt-1.5">
                    {revampProfile.role}
                  </div>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-film-accent-soft">
                  {revampProfile.location}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Personal Voice & Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col gap-7"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-film-accent">
              About Kamsochukwu
            </span>

            <blockquote className="font-editorial text-3xl sm:text-4xl md:text-5xl text-film-ink leading-[1.12] border-l-2 border-film-accent pl-6">
              &ldquo;{revampProfile.statement}&rdquo;
            </blockquote>

            <div className="flex flex-col gap-4 text-sm sm:text-base text-film-secondary font-light leading-relaxed max-w-[60ch]">
              {revampProfile.bioParagraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Honest Craft Standards — Transparent Trust Without Fabricated Logos */}
        <div className="pt-14 border-t border-film-border flex flex-col gap-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-film-accent">
                What You Can Expect
              </span>
              <h3 className="font-editorial text-3xl sm:text-4xl text-film-ink mt-1">
                Standards behind every project.
              </h3>
            </div>
            <span className="font-mono text-[11px] text-film-muted">
              No inflated claims — just consistent craft.
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {revampCraftPrinciples.map((principle) => (
              <div
                key={principle.number}
                className="rounded-xl border border-film-border bg-film-bg/60 p-6 flex flex-col gap-3"
              >
                <span className="font-mono text-xs text-film-accent">
                  {principle.number}
                </span>
                <h4 className="font-editorial text-2xl text-film-ink leading-snug">
                  {principle.title}
                </h4>
                <p className="text-sm text-film-secondary font-light leading-relaxed">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
