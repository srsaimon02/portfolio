"use client";

import { Fragment, useState } from "react";
import type { Section } from "@/data/projects";
import { stripes } from "./stripes";

export default function ProjectSections({ sections }: { sections: Section[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="grid gap-x-12 lg:grid-cols-3">
      {sections.map((section, index) => {
        const isOpen = open === index;
        return (
          <Fragment key={section.title}>
            <h2>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`section-${index}`}
                onClick={() => setOpen(isOpen ? null : index)}
                className="focus-ring w-full cursor-pointer py-4 text-left"
              >
                <span className="flex items-center justify-between gap-4">
                  <span>
                    <span className="block text-[21px] font-semibold tracking-[-0.015em]">{section.title}</span>
                    <span className="mt-0.5 block text-muted">{section.line}</span>
                  </span>
                  <svg aria-hidden="true" className={`size-6 shrink-0 text-[#d11a2a] transition-transform duration-300 motion-reduce:transition-none ${isOpen ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 9l7 7 7-7" />
                  </svg>
                </span>
                <span className={`mt-3 block h-2.5 skew-x-[45deg] transition-colors duration-300 ${isOpen ? "bg-[#0f2a50]" : stripes[index % stripes.length]}`} />
              </button>
            </h2>
            <div
              id={`section-${index}`}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none lg:order-last lg:col-span-full ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0"}`}
            >
              <div className="overflow-hidden">
                <div className="pt-3 pb-5 text-[17px] leading-relaxed md:columns-2 md:gap-12">
                  {section.body.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)} className="mb-4 break-inside-avoid">{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </Fragment>
        );
      })}
    </div>
  );
}
