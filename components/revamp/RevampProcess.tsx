"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { revampProcess } from "@/data/revamp";

export default function RevampProcess() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="process"
      className="scroll-mt-24 py-24 md:py-32 border-b border-film-border"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Sticky Narrative Header */}
        <div className="lg:col-span-5 lg:sticky lg:top-32 flex flex-col gap-5">
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-film-accent">
            The Creative Process
          </span>
          <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl text-film-ink leading-[1.03]">
            From raw clips to a{" "}
            <span className="italic text-film-secondary">finished story.</span>
          </h2>
          <p className="text-sm sm:text-base text-film-secondary font-light leading-relaxed max-w-[42ch]">
            A calm, transparent five-step workflow so you always know what is
            happening next — whether we are filming together in Lagos or editing
            remotely from anywhere.
          </p>

          {/* Interactive Step Progress Pills */}
          <div className="hidden lg:flex flex-wrap items-center gap-2 pt-4">
            {revampProcess.map((s, i) => (
              <button
                key={s.step}
                type="button"
                onClick={() => setActiveStep(i)}
                className={`rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors border ${
                  activeStep === i
                    ? "border-film-accent bg-film-accent/15 text-film-accent-soft"
                    : "border-film-border bg-film-surface text-film-muted hover:text-film-ink"
                }`}
              >
                {s.step} {s.title}
              </button>
            ))}
          </div>
        </div>

        {/* Right Editorial Progression */}
        <ol className="lg:col-span-7 flex flex-col divide-y divide-film-border border-t border-film-border">
          {revampProcess.map((item, idx) => {
            const isHighlighted = activeStep === idx;
            return (
              <motion.li
                key={item.step}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => setActiveStep(idx)}
                onClick={() => setActiveStep(idx)}
                className={`py-8 sm:py-10 px-4 -mx-4 rounded-xl grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-start transition-colors cursor-default ${
                  isHighlighted ? "bg-film-surface/60" : "hover:bg-film-surface/35"
                }`}
              >
                <div className="sm:col-span-3 flex sm:flex-col items-baseline gap-3 sm:gap-1">
                  <span
                    className={`font-editorial text-4xl sm:text-5xl leading-none transition-colors ${
                      isHighlighted ? "text-film-accent" : "text-film-muted"
                    }`}
                  >
                    {item.step}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-film-ink">
                    {item.title}
                  </span>
                </div>

                <div className="sm:col-span-9 flex flex-col gap-3">
                  <h3 className="font-editorial text-2xl sm:text-3xl text-film-ink leading-snug">
                    {item.headline}
                  </h3>
                  <p className="text-sm sm:text-base text-film-secondary font-light leading-relaxed">
                    {item.description}
                  </p>
                  <div className="pt-1">
                    <span className="inline-block rounded-full border border-film-border bg-film-bg/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-film-muted">
                      Output: {item.deliverable}
                    </span>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
