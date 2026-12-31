import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlugWithNext } from "@/lib/portfolio-data";
import RevampProjectDetail from "@/components/revamp/RevampProjectDetail";

export const dynamic = "force-dynamic";

interface PageProps {
  params: { slug: string };
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { project } = await getProjectBySlugWithNext(params.slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.summary || `${project.title} — ${project.client}`,
  };
}

export default async function WorkDetailPage({ params }: PageProps) {
  const { project, nextProject, settings } = await getProjectBySlugWithNext(
    params.slug,
  );
  if (!project) notFound();

  return (
    <RevampProjectDetail
      project={project}
      nextProject={nextProject}
      settings={settings}
    />
  );
}
