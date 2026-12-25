import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Resume from "@/components/Resume";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <main className="relative overflow-clip bg-paper">
        <Projects />
        <Resume />
        <Footer />
      </main>
    </>
  );
}
