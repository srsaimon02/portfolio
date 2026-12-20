import Hero from "@/components/Hero";
import Story from "@/components/Story";
import Projects from "@/components/Projects";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <main className="relative overflow-hidden bg-paper">
        <div aria-hidden="true" className="absolute -left-[200px] top-[300px] w-[760px] h-[640px] rounded-full bg-[radial-gradient(circle,rgba(26,156,240,0.4),transparent_70%)] blur-[40px]" />
        <div aria-hidden="true" className="absolute -right-[220px] top-[45%] w-[760px] h-[640px] rounded-full bg-[radial-gradient(circle,rgba(214,40,52,0.3),transparent_70%)] blur-[40px]" />
        <div aria-hidden="true" className="absolute left-[20%] -bottom-[200px] w-[860px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(26,156,240,0.35),transparent_70%)] blur-[40px]" />
        <Story />
        <Projects />
        <Resume />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
