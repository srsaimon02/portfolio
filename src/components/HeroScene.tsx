"use client";

import { useEffect, useRef } from "react";

export default function HeroScene({ children }: { children: React.ReactNode }) {
  const section = useRef<HTMLDivElement>(null);
  const spot = useRef<HTMLDivElement>(null);
  const lightText = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let stopped = false;
    let stop = () => {};

    import("@/hero/scene").then(({ createHeroScene }) => {
      if (stopped || !section.current || !spot.current || !lightText.current) return;
      stop = createHeroScene(section.current, spot.current, lightText.current);
    });

    return () => {
      stopped = true;
      stop();
    };
  }, []);

  return (
    <div ref={section} aria-hidden="true" className="absolute inset-0">
      <div ref={spot} className="absolute inset-x-0 top-16 h-[55%] lg:top-0 lg:left-auto lg:h-full lg:w-[64%]" />
      <div ref={lightText} className="pointer-events-none absolute inset-0 z-10 text-white [clip-path:inset(100%)]">
        {children}
      </div>
    </div>
  );
}
