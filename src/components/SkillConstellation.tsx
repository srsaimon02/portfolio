"use client";

import Image from "next/image";
import { useState } from "react";
import { skills, type Depth } from "@/data/skills";

const sizes: Record<Depth, { bubble: string; icon: number; blur: string }> = {
  near: { bubble: "size-24 backdrop-blur-[6px]", icon: 46, blur: "" },
  mid: { bubble: "size-[76px] backdrop-blur-[10px]", icon: 36, blur: "" },
  far: { bubble: "size-[60px] backdrop-blur-[14px]", icon: 29, blur: "md:blur-[1.4px]" },
};

export default function SkillConstellation() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="relative mx-auto w-[min(1200px,100%-40px)] md:w-auto md:mx-0 flex flex-wrap justify-center content-center gap-4 py-10 md:block md:min-h-[400px] md:py-0">
      {skills.map((skill) => {
        const isOn = skill.name === active;
        const isDim = active !== null && !isOn;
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
              data-active={isOn || undefined}
              onMouseEnter={() => setActive(skill.name)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(skill.name)}
              onBlur={() => setActive(null)}
              className={[
                "glass-bubble focus-ring",
                size.bubble,
                isOn ? "" : size.blur,
                isDim ? "opacity-35" : skill.depth === "far" && !isOn ? "md:opacity-75" : "",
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
