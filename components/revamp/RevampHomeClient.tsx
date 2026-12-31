"use client";

import React, { useState } from "react";
import { PortfolioProject, SiteSettings } from "@/lib/portfolio-data";
import RevampHeader from "@/components/revamp/RevampHeader";
import RevampHero from "@/components/revamp/RevampHero";
import RevampSelectedWork from "@/components/revamp/RevampSelectedWork";
import RevampServices from "@/components/revamp/RevampServices";
import RevampProcess from "@/components/revamp/RevampProcess";
import RevampAbout from "@/components/revamp/RevampAbout";
import RevampContact from "@/components/revamp/RevampContact";
import RevampFooter from "@/components/revamp/RevampFooter";
import RevampVideoModal from "@/components/revamp/RevampVideoModal";

interface RevampHomeClientProps {
  projects: PortfolioProject[];
  settings: SiteSettings;
}

export default function RevampHomeClient({
  projects,
  settings,
}: RevampHomeClientProps) {
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(
    null,
  );

  return (
    <div className="revamp-shell min-h-screen flex flex-col bg-film-bg text-film-ink font-sans antialiased">
      <div className="revamp-grain" aria-hidden="true" />
      <RevampHeader settings={settings} />
      <main className="flex-grow">
        <RevampHero
          projects={projects}
          settings={settings}
          onOpenProject={setActiveProject}
        />
        <RevampSelectedWork
          projects={projects}
          onOpenProject={setActiveProject}
        />
        <RevampServices />
        <RevampProcess />
        <RevampAbout />
        <RevampContact settings={settings} />
      </main>
      <RevampFooter settings={settings} />

      <RevampVideoModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </div>
  );
}
