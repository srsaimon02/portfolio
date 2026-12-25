import type { Metadata } from "next";
import { Suspense } from "react";
import Footer from "@/components/Footer";
import NavBar from "@/components/NavBar";
import { projects } from "@/data/projects";
import { ProjectDetails } from "./project-details";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project ? { title: `${project.title} | Saimon`, description: project.summary } : {};
}

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <main className="relative min-h-svh overflow-clip bg-paper">
      <NavBar current="Work" />

      <Suspense fallback={<ProjectSkeleton />}>
        <ProjectDetails params={params} />
      </Suspense>

      <Footer />
    </main>
  );
}

function ProjectSkeleton() {
  return (
    <div aria-hidden="true" className="mx-auto w-[min(1200px,100%-40px)] pt-28 pb-24 motion-safe:animate-pulse">
      <div className="h-[clamp(40px,4.6vw,60px)] w-2/3 max-w-[420px] bg-ink/8" />
      <div className="mt-10 aspect-[16/10] bg-ink/6 md:mx-[100px] md:mt-14" />
    </div>
  );
}
