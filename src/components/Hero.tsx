import HeroScene from "./HeroScene";
import NavBar from "./NavBar";

export default function Hero() {
  return (
    <header className="relative min-h-svh overflow-hidden bg-paper">
      <HeroScene />
      <NavBar />

      <div className="pointer-events-none relative mx-auto flex min-h-svh w-[min(1200px,100%-40px)] flex-col justify-end pb-[8svh] lg:justify-center lg:pb-0">        <h1 className="text-[clamp(48px,5.5vw,76px)] font-bold leading-none tracking-[-0.04em]">Saimon</h1>
        <p className="mt-4 text-[clamp(17px,1.5vw,20px)] leading-snug text-muted">
          Final-year Computer Science,
          <br />
          University of Nottingham
        </p>

        <div className="pointer-events-auto mt-9 ml-2 flex w-fit flex-wrap gap-x-8 gap-y-4">
          <a href="#projects" className="plate plate-red">See my work</a>
          <a href="/saimon-rahman-cv.pdf" className="plate plate-navy">CV</a>
        </div>
      </div>
    </header>
  );
}
