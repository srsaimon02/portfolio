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
    <main className="relative overflow-hidden bg-paper min-h-screen">
      <div aria-hidden="true" className="absolute -left-[200px] -top-[100px] w-[860px] h-[640px] rounded-full bg-[radial-gradient(circle,rgba(26,156,240,0.42),transparent_70%)] blur-[40px]" />
      <div aria-hidden="true" className="absolute -right-[200px] top-[900px] w-[760px] h-[640px] rounded-full bg-[radial-gradient(circle,rgba(214,40,52,0.26),transparent_70%)] blur-[40px]" />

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
    <div aria-hidden="true" className="relative mx-auto w-[min(1200px,100%-40px)] pt-28 md:pt-36 pb-20 md:pb-24 motion-safe:animate-pulse">
      <div className="flex gap-2">
        <span className="h-[27px] w-24 rounded-full bg-ink/6" />
        <span className="h-[27px] w-28 rounded-full bg-ink/6" />
      </div>
      <div className="flex flex-col gap-3 max-w-[900px] mt-[18px]">
        <span className="h-[clamp(36px,5vw,52px)] rounded-2xl bg-ink/8" />
        <span className="h-[clamp(36px,5vw,52px)] w-2/3 rounded-2xl bg-ink/8" />
      </div>
      <div className="flex flex-col gap-2.5 max-w-[760px] mt-[18px]">
        <span className="h-5 rounded-full bg-ink/6" />
        <span className="h-5 w-4/5 rounded-full bg-ink/6" />
      </div>
      <div className="glass h-[100px] mt-10 rounded-3xl" />
      <div className="glass w-full aspect-video mt-7 rounded-[28px]" />
    </div>
  );
}
