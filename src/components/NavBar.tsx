"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { contact } from "@/data/resume";

const links = [
  { label: "Work", href: "/#work" },
  { label: "Resume", href: "/#resume" },
  { label: "Contact", href: `mailto:${contact.email}` },
];

function useSection() {
  const [section, setSection] = useState<string | null>(null);

  useEffect(() => {
    function update() {
      const line = innerHeight * 0.4;
      const reached = links.filter(({ label }) => {
        const top = document.getElementById(label.toLowerCase())?.getBoundingClientRect().top;
        return label !== "Contact" && top !== undefined && top < line;
      });
      setSection(reached.at(-1)?.label ?? null);
    }

    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);

  return section;
}

export default function NavBar({ current }: { current?: string }) {
  const section = useSection();
  const [pointedAt, setPointedAt] = useState<string | null>(null);
  const highlight = useRef<HTMLSpanElement>(null);
  const items = useRef(new Map<string, HTMLAnchorElement>());

  const selected = pointedAt ?? current ?? section;

  useEffect(() => {
    const plate = highlight.current;
    if (!plate) return;

    function place() {
      const target = selected && items.current.get(selected);
      if (!plate) return;
      plate.style.opacity = target ? "1" : "0";
      if (!target) return;
      plate.style.width = `${target.offsetWidth}px`;
      plate.style.transform = `translateX(${target.offsetLeft}px)`;
    }

    place();
    addEventListener("resize", place);
    return () => removeEventListener("resize", place);
  }, [selected]);

  return (
    <nav className="pointer-events-none fixed inset-x-0 top-[18px] z-20">
      <div
        className="pointer-events-auto relative mx-auto flex w-fit items-center gap-1.5 py-[7px] pr-4 pl-5"
        onPointerLeave={() => setPointedAt(null)}
      >
        <div aria-hidden="true" className="absolute inset-0 -skew-x-[17.8deg] bg-white" />
        <span ref={highlight} aria-hidden="true" className="absolute left-0 h-9.5 opacity-0 transition-[transform,width,opacity] duration-300 ease-out motion-reduce:transition-none">
          <span className="block size-full -skew-x-[17.8deg] bg-[#0f2a50]" />
        </span>

        <Link href="/" aria-label="Home" className="focus-ring relative shrink-0 p-1.5 transition-opacity hover:opacity-70">
          <Image src="/logo.svg" alt="" width={24} height={24} className="size-6" />
        </Link>

        {links.map(({ label, href }) => (
          <Link
            key={label}
            href={href}
            ref={(link) => {
              if (link) items.current.set(label, link);
              return () => {
                items.current.delete(label);
              };
            }}
            aria-current={label === (current ?? section) ? "true" : undefined}
            className={`focus-ring relative px-3.5 py-2 text-[15px] font-medium transition-colors duration-200 ${label === selected ? "text-white" : "text-ink"}`}
            onPointerEnter={(event) => {
              if (event.pointerType !== "touch") setPointedAt(label);
            }}
            onFocus={(event) => {
              if (event.currentTarget.matches(":focus-visible")) setPointedAt(label);
            }}
            onBlur={() => setPointedAt(null)}
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
