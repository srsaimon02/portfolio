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
      <div ref={spot} className="absolute inset-x-0 bottom-0 h-[55%] md:left-auto md:h-full md:w-[64%]" />
    </div>
  );
}
