import Image from "next/image";
import NavBar from "./NavBar";

export default function Hero() {
  return (
    <header className="relative min-h-svh overflow-hidden bg-paper">
      <NavBar />

      <div className="relative mx-auto flex min-h-svh w-[min(1200px,100%-40px)] flex-col gap-12 pt-28 pb-12 md:flex-row md:items-center md:justify-between md:py-24">
        <div>
          <h1 className="text-[clamp(48px,5.5vw,76px)] font-bold leading-none tracking-[-0.04em]">Saimon</h1>
          <p className="mt-4 text-[clamp(17px,1.5vw,20px)] leading-snug text-muted">
            Final-year Computer Science,
            <br />
            University of Nottingham
          </p>

          <div className="mt-9 ml-2 flex flex-wrap gap-x-8 gap-y-4">
            <a href="#projects" className="plate plate-red">See my work</a>
            <a href="/saimon-rahman-cv.pdf" className="plate plate-navy">CV</a>
          </div>
        </div>

        <Image src="/logo.svg" alt="" width={560} height={560} loading="eager" className="m-auto w-[min(78%,38svh)] md:mr-0 md:w-[min(46%,62svh)]" />
      </div>
    </header>
  );
}
