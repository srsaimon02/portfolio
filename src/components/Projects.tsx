"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/data/projects";
import CardPile from "./CardPile";

const SLIDE_OUT = 260;
const stripes = ["bg-[#6b7f96]", "bg-[#94a8bc]", "bg-[#c3d0dc]"];

function Arrow({ flip }: { flip?: boolean }) {
  return (
    <svg aria-hidden="true" className="size-6 md:size-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d={flip ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}

export default function Projects() {
  const [front, setFront] = useState(0);
  const [leaving, setLeaving] = useState<{ index: number; side: number } | null>(null);
  const firstTap = useRef(false);

  useEffect(() => {
    if (!leaving) return;
    const timer = setTimeout(() => setLeaving(null), SLIDE_OUT);
    return () => clearTimeout(timer);
  }, [leaving]);

  function show(index: number, side = index > front ? -1 : 1) {
    if (index === front) return;
    setLeaving({ index: front, side });
    setFront(index);
  }

  function swipe(step: 1 | -1) {
    show((front + step + projects.length) % projects.length, -step);
  }

  const { name, where, madeWith } = projects[front].card;
  const arrow = "plate plate-red plate-side grid h-20 w-11 cursor-pointer place-items-center p-0 md:h-28 md:w-16";

  return (
    <section id="work" className="relative overflow-clip py-20 lg:py-28">
      <div className="mx-auto grid w-[min(1200px,100%-40px)] items-center gap-12 lg:grid-cols-[1fr_1.9fr]">
        <div>
          <h2 className="text-[clamp(36px,4vw,48px)] font-bold leading-none tracking-[-0.035em]">Work</h2>
          <ul className="mt-6 -ml-3.5">
            {projects.map((project, index) => (
              <li key={project.slug}>
                <Link
                  href={`/projects/${project.slug}`}
                  className={`focus-ring flex min-h-12 w-fit items-center rounded-2xl px-3.5 text-[21px] font-semibold tracking-[-0.015em] transition-colors ${index === front ? "bg-white shadow-[0_2px_14px_rgba(0,0,0,0.08)]" : ""}`}
                  onPointerEnter={(event) => {
                    if (event.pointerType !== "touch") show(index);
                  }}
                  onPointerDown={(event) => {
                    firstTap.current = event.pointerType === "touch" && index !== front;
                  }}
                  onFocus={(event) => {
                    if (event.currentTarget.matches(":focus-visible")) show(index);
                  }}
                  onClick={(event) => {
                    if (!firstTap.current) return;
                    firstTap.current = false;
                    event.preventDefault();
                    show(index);
                  }}
                >
                  {project.card.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-10 md:gap-x-9">
          <button type="button" aria-label="Previous project" onClick={() => swipe(-1)} className={arrow}>
            <Arrow flip />
          </button>
          <CardPile projects={projects} front={front} leaving={leaving} onSwipe={swipe} />
          <button type="button" aria-label="Next project" onClick={() => swipe(1)} className={arrow}>
            <Arrow />
          </button>

          <div aria-live="polite" className="col-start-2 grid gap-4">
            {[name, where, madeWith].map((text, line) => (
              <div key={line}>
                <p
                  key={text}
                  className={`animate-appear text-[clamp(17px,1.7vw,22px)] leading-snug motion-reduce:animate-none ${line === 0 ? "font-semibold" : "text-muted"}`}
                >
                  {text}
                </p>
                <div aria-hidden="true" className={`mt-1.5 h-2.5 skew-x-[45deg] ${stripes[line]}`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
