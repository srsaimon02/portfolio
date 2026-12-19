import Image from "next/image";
import NavBar from "./NavBar";
import SkillConstellation from "./SkillConstellation";

export default function Hero() {
  return (
    <header className="relative min-h-svh grid grid-rows-[1fr_auto] bg-paper overflow-hidden pt-24 pb-10 md:pb-14">

      <div aria-hidden="true" className="absolute left-[8%] -top-5 w-[760px] h-[640px] rounded-full bg-[radial-gradient(circle,rgba(26,156,240,0.62),rgba(26,156,240,0.18)_45%,transparent_72%)] blur-[40px] animate-drift-a motion-reduce:animate-none" />
      <div aria-hidden="true" className="absolute left-[47%] top-[150px] w-[740px] h-[620px] rounded-full bg-[radial-gradient(circle,rgba(214,40,52,0.46),rgba(214,40,52,0.12)_45%,transparent_72%)] blur-[40px] animate-drift-b motion-reduce:animate-none" />

      <NavBar />

      <div className="relative z-10">
        <SkillConstellation />
      </div>

      <div className="relative z-10 mx-auto w-[min(1200px,100%-40px)] flex flex-wrap justify-between items-end gap-x-10 gap-y-6">

        <div>
          <h1 className="flex items-center gap-[0.22em] text-[clamp(56px,8vw,96px)] font-bold tracking-[-0.04em] leading-none">
            <Image src="/logo_animated.svg" alt="" width={94} height={62} priority className="h-[0.65em] w-auto" />
            Saimon
          </h1>
          <p className="max-w-[600px] mt-6 text-[clamp(18px,2vw,24px)] font-semibold leading-tight">
            Third-year computer science student, rebuilding my foundations one project at a time.
          </p>
        </div>

        <div className="flex gap-4">
          <a href="mailto:srs.saimon02@gmail.com" className="px-[22px] py-3 rounded-full border border-ink text-[17px] leading-tight whitespace-nowrap transition-colors hover:bg-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-blue">
            Get in touch
          </a>
          <a href="#pathfinder" className="px-[22px] py-3 rounded-full border border-ink bg-ink text-white text-[17px] leading-tight whitespace-nowrap transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-blue">
            Try the pathfinder
          </a>
        </div>
      </div>
    </header>
  );
}
