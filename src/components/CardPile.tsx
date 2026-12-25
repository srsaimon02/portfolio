"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import type { Project } from "@/data/projects";

const frames = [
  "bg-[#1aa0f0] shadow-[1px_1px_#0b6fae,2px_2px_#0b6fae,3px_3px_#0b6fae,4px_4px_#0b6fae]",
  "bg-[#0a1f3d] shadow-[1px_1px_#050f20,2px_2px_#050f20,3px_3px_#050f20,4px_4px_#050f20]",
  "bg-[#0f8fe8] shadow-[1px_1px_#0a62a8,2px_2px_#0a62a8,3px_3px_#0a62a8,4px_4px_#0a62a8]",
];

const resting = ["rotate(0deg)", "rotate(-4deg)", "rotate(4.5deg)"];

type Props = {
  projects: Project[];
  front: number;
  leaving: { index: number; side: number } | null;
  onSwipe: (step: 1 | -1) => void;
};

export default function CardPile({ projects, front, leaving, onSwipe }: Props) {
  const [drag, setDrag] = useState(0);
  const start = useRef<number | null>(null);
  const moved = useRef(false);

  function place(index: number) {
    const depth = (index - front + projects.length) % projects.length;
    if (leaving?.index === index) {
      return { zIndex: 20, transform: `translateX(${leaving.side * 85}%) rotate(${leaving.side * 12}deg)` };
    }
    if (depth === 0 && drag !== 0) {
      return { zIndex: 10, transform: `translateX(${drag}px) rotate(${drag * 0.03}deg)`, transition: "none" };
    }
    return {
      zIndex: 10 - depth,
      transform: resting[Math.min(depth, resting.length - 1)],
      visibility: depth < resting.length ? ("visible" as const) : ("hidden" as const),
    };
  }

  function endDrag() {
    if (start.current === null) return;
    start.current = null;
    if (Math.abs(drag) > 70) onSwipe(drag < 0 ? 1 : -1);
    setDrag(0);
  }

  return (
    <div className="relative aspect-[16/10] w-full">
      {projects.map((project, index) => {
        const isFront = index === front;
        return (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            draggable={false}
            tabIndex={-1}
            aria-hidden={!isFront}
            aria-label={`Open ${project.card.name}`}
            style={place(index)}
            className={`focus-ring absolute inset-0 touch-pan-y select-none p-2 transition-transform duration-300 ease-out motion-reduce:transition-none md:p-2.5 ${frames[index % frames.length]} ${isFront ? "" : "pointer-events-none"}`}
            onPointerDown={(event) => {
              if (event.button !== 0) return;
              start.current = event.clientX;
              moved.current = false;
            }}
            onPointerMove={(event) => {
              if (start.current === null) return;
              const distance = event.clientX - start.current;
              if (!moved.current && Math.abs(distance) < 6) return;
              if (!moved.current) event.currentTarget.setPointerCapture(event.pointerId);
              moved.current = true;
              setDrag(distance);
            }}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onClick={(event) => {
              if (moved.current) event.preventDefault();
            }}
          >
            <Image
              src={project.image.src}
              alt={project.image.alt}
              width={project.image.width}
              height={project.image.height}
              sizes="(min-width: 1024px) 560px, 75vw"
              draggable={false}
              className={`size-full bg-white object-cover transition-opacity duration-200 ${isFront || leaving?.index === index ? "" : "opacity-0"}`}
            />
          </Link>
        );
      })}
    </div>
  );
}
