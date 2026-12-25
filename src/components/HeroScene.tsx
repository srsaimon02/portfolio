"use client";

import { useEffect, useRef } from "react";

export default function HeroScene() {
  const section = useRef<HTMLDivElement>(null);
  const spot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let stopped = false;
    let stop = () => {};

    import("@/hero/scene").then(({ createHeroScene }) => {
      if (stopped || !section.current || !spot.current) return;
      stop = createHeroScene(section.current, spot.current);
    });

    return () => {
      stopped = true;
      stop();
    };
  }, []);

  return (
    <div ref={section} aria-hidden="true" className="absolute inset-0">
      <div ref={spot} className="absolute inset-x-0 top-16 h-[55%] lg:top-0 lg:left-auto lg:h-full lg:w-[64%]" />
    </div>
  );
}
