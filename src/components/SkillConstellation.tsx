"use client";

import { useState } from "react";
import Image from "next/image";
import { skills, links, type Depth } from "@/data/skills";

const sizes: Record<Depth, { bubble: string; icon: number; blur: string }> = {
  near: { bubble: "size-24 backdrop-blur-[6px]", icon: 46, blur: "" },
  mid: { bubble: "size-[76px] backdrop-blur-[10px]", icon: 36, blur: "" },
  far: { bubble: "size-[60px] backdrop-blur-[14px]", icon: 29, blur: "md:blur-[1.4px]" },
};

export default function SkillConstellation() {
  const [active, setActive] = useState<string | null>(null);

  const byName = new Map(skills.map((skill) => [skill.name, skill]));

  const linked = new Set<string>();
  for (const [a, b] of links) {
    if (a === active) linked.add(b);
    if (b === active) linked.add(a);
  }

  return (
    <div className="relative mx-auto w-[min(1200px,100%-40px)] md:w-auto md:mx-0 flex flex-wrap justify-center content-center gap-4 py-10 md:block md:min-h-[400px] md:py-0">

      <svg aria-hidden="true" className="absolute inset-0 size-full hidden md:block">
        {links.map(([a, b]) => {
          const from = byName.get(a)!;
          const to = byName.get(b)!;
          const on = a === active || b === active;
          return (
            <line
              key={a + b}
              x1={`${from.x}%`}
              y1={`${from.y}%`}
              x2={`${to.x}%`}
              y2={`${to.y}%`}
              stroke={on ? "#1a9cf0" : active ? "rgba(29,29,31,0.06)" : "rgba(29,29,31,0.16)"}
              strokeWidth={on ? 2 : 1.2}
              strokeDasharray={on ? undefined : "4 6"}
              className="transition-[stroke] duration-300"
            />
          );
        })}
      </svg>

      {skills.map((skill) => {
        const isOn = skill.name === active;
        const isLinked = linked.has(skill.name);
        const isDim = active !== null && !isOn && !isLinked;
        const size = sizes[skill.depth];

        return (
          <div
            key={skill.name}
            style={{ "--x": `${skill.x}%`, "--y": `${skill.y}%` } as React.CSSProperties}
            className={`relative md:absolute md:left-(--x) md:top-(--y) md:-translate-1/2 ${isOn ? "z-10" : ""}`}
          >
            <button
              type="button"
              aria-label={skill.name}
              onMouseEnter={() => setActive(skill.name)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(skill.name)}
              onBlur={() => setActive(null)}
              className={[
                "relative isolate overflow-hidden grid place-items-center rounded-full cursor-pointer",
                "bg-linear-to-b from-white/30 to-white/10 border border-white/65 backdrop-saturate-[1.9]",
                "shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),inset_0_-10px_18px_rgba(255,255,255,0.18),inset_0_-1px_1px_rgba(0,0,0,0.08),0_8px_20px_rgba(0,0,0,0.07)]",
                "before:absolute before:inset-[2px_14%_55%_14%] before:rounded-full before:bg-linear-to-b before:from-white/85 before:to-white/0 before:-z-10 before:content-['']",
                "transition-[scale,opacity,filter,box-shadow,background-color] duration-[450ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]",
                "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-blue",
                size.bubble,
                isOn ? "scale-112 from-white/50 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_0_0_4px_rgba(26,156,240,0.18),0_18px_40px_rgba(0,0,0,0.14)]" : "",
                isOn || isLinked ? "" : size.blur,
                isDim ? "opacity-35" : skill.depth === "far" && !isOn && !isLinked ? "md:opacity-75" : "",
              ].join(" ")}
            >
              <Image src={`/icons/${skill.icon}`} alt="" width={size.icon} height={size.icon} className="drop-shadow-[0_1px_1px_rgba(0,0,0,0.15)]" />
            </button>

            {isOn && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 px-3 py-1.5 rounded-full bg-ink/85 text-white text-[13px] font-medium whitespace-nowrap pointer-events-none">
                {skill.name}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
