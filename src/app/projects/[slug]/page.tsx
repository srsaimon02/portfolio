import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import { projects, toneClasses } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project ? { title: `${project.title} | Saimon`, description: project.summary } : {};
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[index + 1];

  return (
    <main className="relative overflow-hidden bg-paper min-h-screen">
      <div aria-hidden="true" className="absolute -left-[200px] -top-[100px] w-[860px] h-[640px] rounded-full bg-[radial-gradient(circle,rgba(26,156,240,0.42),transparent_70%)] blur-[40px]" />
      <div aria-hidden="true" className="absolute -right-[200px] top-[900px] w-[760px] h-[640px] rounded-full bg-[radial-gradient(circle,rgba(214,40,52,0.26),transparent_70%)] blur-[40px]" />

      <article className="relative mx-auto w-[min(1200px,100%-40px)] pt-8 md:pt-12 pb-20 md:pb-24">
        <Link
          href="/#work"
          className="glass inline-flex items-center gap-2 px-[18px] py-2.5 rounded-full text-[15px] transition-colors hover:bg-white/60 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-blue"
        >
          ← All projects
        </Link>

        <div className="flex flex-wrap gap-2 mt-10 md:mt-12">
          {project.tags.map((tag) => (
            <span key={tag.label} className={`px-[11px] py-[5px] rounded-full text-[13px] font-semibold ${toneClasses[tag.tone]}`}>
              {tag.label}
            </span>
          ))}
        </div>
        <h1 className="max-w-[900px] mt-[18px] text-[clamp(36px,5vw,52px)] font-bold leading-[1.05] tracking-[-0.03em]">{project.heading}</h1>
        <p className="max-w-[760px] mt-[18px] text-[clamp(18px,2vw,21px)] leading-[1.45] text-body">{project.intro}</p>

        <dl className="glass grid grid-cols-2 md:grid-cols-5 gap-6 mt-10 px-7 py-6 rounded-3xl">
          {project.facts.map((fact) => (
            <div key={fact.label} className={fact.label === "Tools" ? "col-span-2 md:col-span-1" : ""}>
              <dt className="text-[13px] text-muted">{fact.label}</dt>
              <dd className="mt-1 text-[17px] font-semibold">{fact.value}</dd>
            </div>
          ))}
        </dl>

        {project.video ? (
          <figure className="mt-7">
            <video
              controls
              playsInline
              preload="metadata"
              poster={project.video.poster}
              className="w-full aspect-video rounded-[28px] bg-ink object-cover shadow-[0_12px_36px_rgba(0,0,0,0.12)]"
            >
              <source src={project.video.src} type="video/mp4" />
            </video>
            <figcaption className="mt-3 text-sm text-muted">{project.video.caption}</figcaption>
          </figure>
        ) : (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            priority
            className="w-full h-auto mt-7 rounded-[28px] shadow-[0_12px_36px_rgba(0,0,0,0.08)]"
          />
        )}

        <div className="mt-12 md:mt-14">
          {project.sections.map((section) => (
            <section key={section.title} className="grid md:grid-cols-[260px_minmax(0,1fr)] gap-3 md:gap-12 py-8 md:py-9 border-t border-ink/8">
              <h2 className="text-2xl font-semibold leading-[1.2]">{section.title}</h2>
              <div className="flex flex-col gap-4 max-w-[680px] text-lg leading-[1.6] text-[#2c2c2e]">
                {section.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <Link
          href={next ? `/projects/${next.slug}` : "/#work"}
          className="glass group flex justify-between items-center gap-6 mt-14 px-8 py-7 rounded-[28px] transition-colors hover:bg-white/60 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-blue"
        >
          <span>
            <span className="block text-sm text-muted">{next ? "Next project" : "More on the way"}</span>
            <span className="block mt-1 text-2xl font-semibold">{next ? next.title : "Back to all projects"}</span>
          </span>
          <span className="text-2xl transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </article>

      <Footer />
    </main>
  );
}
