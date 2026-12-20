"use client";
 
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { projects, toneClasses } from "@/data/projects";
 
function Arrow({ flip }: { flip?: boolean }) {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d={flip ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}
 
export default function Projects() {
  const rowRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });
 
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const update = () =>
      setEdges({
        start: row.scrollLeft <= 4,
        end: row.scrollLeft + row.clientWidth >= row.scrollWidth - 4,
      });
    update();
    row.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      row.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
 
  const move = (direction: number) => {
    const row = rowRef.current;
    const card = row?.firstElementChild as HTMLElement | null;
    if (!row || !card) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollBy({ left: direction * (card.offsetWidth + 24), behavior: still ? "auto" : "smooth" });
  };
 
  const navButton =
    "glass size-12 flex items-center justify-center rounded-full transition-opacity disabled:opacity-35 disabled:cursor-default cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue";
 
  return (
    <section id="projects" className="relative py-16 md:py-20">
      <div className="mx-auto w-[min(1200px,100%-40px)] flex flex-wrap justify-between items-end gap-6 mb-8 md:mb-10">
        <div>
          <h2 className="text-[clamp(40px,5vw,52px)] font-bold leading-[1.05] tracking-[-0.03em]">Projects</h2>
          <p className="max-w-[560px] mt-3 text-[19px] text-body">
            Things I have built at university and on my own. Pick one to read how it came together.
          </p>
        </div>
        <div className={`gap-3 ${edges.start && edges.end ? "hidden" : "flex"}`}>
          <button type="button" aria-label="Previous project" onClick={() => move(-1)} disabled={edges.start} className={navButton}>
            <Arrow flip />
          </button>
          <button type="button" aria-label="Next project" onClick={() => move(1)} disabled={edges.end} className={navButton}>
            <Arrow />
          </button>
        </div>
      </div>
 
      <div
        ref={rowRef}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-[max(20px,calc((100%-1200px)/2))] scroll-px-[max(20px,calc((100%-1200px)/2))] pt-2.5 pb-8"
      >
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="glass group flex-none w-[min(440px,calc(100vw-56px))] snap-start flex flex-col p-3.5 rounded-[28px] transition-transform duration-350 ease-[cubic-bezier(.34,1.56,.64,1)] hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue"
          >
            <Image
              src={project.image.src}
              alt={project.image.alt}
              width={project.image.width}
              height={project.image.height}
              sizes="440px"
              className="w-full aspect-[16/10] object-cover rounded-[18px]"
            />
            <div className="flex flex-col flex-1 gap-3 px-3 pt-5 pb-2.5">
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag.label} className={`px-[11px] py-[5px] rounded-full text-[13px] font-semibold ${toneClasses[tag.tone]}`}>
                    {tag.label}
                  </span>
                ))}
              </div>
              <h3 className="text-2xl font-semibold leading-[1.15] tracking-[-0.01em]">{project.title}</h3>
              <p className="text-base leading-normal text-body">{project.summary}</p>
              <ul className="flex flex-wrap gap-1.5">
                {project.tech.map((item) => (
                  <li key={item} className="px-[11px] py-[5px] rounded-full bg-ink/6 text-[13px]">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-auto pt-2 text-base font-semibold text-[#0a62a8]">
                {project.cta} <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
 