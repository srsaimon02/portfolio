import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Arrow from "@/components/Arrow";
import ProjectSections from "@/components/ProjectSections";
import { projects } from "@/data/projects";

const arrow = "plate plate-red plate-side row-start-2 grid h-20 w-11 place-items-center p-0 md:row-start-1 md:h-28 md:w-16";

export async function ProjectDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const { card, image, video, embed, tools, sections } = projects[index];
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="mx-auto w-[min(1200px,100%-40px)] pt-28 pb-24">
      <h1 className="text-[clamp(40px,4.6vw,60px)] font-bold leading-none tracking-[-0.035em]">{card.name}</h1>

      <div className="mt-10 grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-9 md:mt-14 md:gap-x-9 md:gap-y-12">
        <Link href={`/projects/${previous.slug}`} aria-label={`Previous project: ${previous.card.name}`} className={arrow}>
          <Arrow flip />
        </Link>

        <div className="relative col-span-3 mx-2 md:col-span-1 md:col-start-2 md:row-start-1 md:mx-0">
          <div aria-hidden="true" className="absolute inset-0 rotate-[-3deg] bg-[#0a1f3d] shadow-[4px_4px_#050f20]" />
          <div aria-hidden="true" className="absolute inset-0 rotate-[3deg] bg-[#0f8fe8] shadow-[4px_4px_#0a62a8]" />
          <div className="relative bg-[#1aa0f0] p-2 shadow-[1px_1px_#0b6fae,2px_2px_#0b6fae,3px_3px_#0b6fae,4px_4px_#0b6fae] md:p-2.5">
            {embed ? (
              <div className="@container">
                <iframe
                  src={embed.src}
                  title={embed.title}
                  allow="fullscreen; autoplay"
                  className="block h-[608px] w-full bg-white @min-[641px]:h-[624px]"
                />
                <p className="pt-2 text-center text-[15px] text-ink">
                  Play more free games at <a href="https://gamelake.com/" className="focus-ring font-semibold underline">GameLake</a>
                </p>
              </div>
            ) : video ? (
              <video autoPlay muted controls playsInline poster={video.poster} aria-label={video.label} className="aspect-video w-full bg-ink object-cover">
                <source src={video.src} type="video/mp4" />
              </video>
            ) : (
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(min-width: 1240px) 1000px, 95vw"
                priority
                className="h-auto w-full bg-white"
              />
            )}
          </div>
        </div>

        <Link href={`/projects/${next.slug}`} aria-label={`Next project: ${next.card.name}`} className={`${arrow} col-start-3`}>
          <Arrow />
        </Link>

        <p className="col-start-2 row-start-2 text-center text-[17px] leading-snug md:text-[19px]">{tools}</p>
      </div>

      <div className="mt-10">
        <ProjectSections sections={sections} />
      </div>
    </article>
  );
}
