import React from "react";
import { getPortfolioData } from "@/lib/portfolio-data";
import RevampHomeClient from "@/components/revamp/RevampHomeClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { projects, settings } = await getPortfolioData();
  return <RevampHomeClient projects={projects} settings={settings} />;
}
