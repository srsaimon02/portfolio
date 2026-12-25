import type { Metadata } from "next";
import Link from "next/link";
import LostScene from "@/components/LostScene";
import NavBar from "@/components/NavBar";

export const metadata: Metadata = {
  title: "Page not found | Saimon",
};

export default function NotFound() {
  return (
    <main className="relative min-h-svh overflow-hidden bg-paper">
      <LostScene />
      <NavBar />

      <div className="pointer-events-none relative mx-auto flex min-h-svh w-[min(1200px,100%-40px)] flex-col justify-end pb-[8svh] lg:justify-center lg:pb-0">
        <h1 className="text-[clamp(40px,4.4vw,60px)] font-bold leading-none tracking-[-0.04em]">
          Page not <br />
          found
        </h1>
        <Link href="/" className="plate plate-red pointer-events-auto mt-9 ml-2 w-fit">Take me home</Link>
      </div>
    </main>
  );
}
