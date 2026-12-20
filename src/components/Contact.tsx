import { contact } from "@/data/resume";

export default function Contact() {
  return (
    <section id="contact" className="relative px-5 pt-24 pb-20 md:pt-30 md:pb-25 text-center">
      <h2 className="text-[clamp(40px,5vw,52px)] font-bold leading-[1.05] tracking-[-0.03em]">Let&apos;s build something.</h2>
      <p className="max-w-[520px] mx-auto mt-4 mb-8 text-[19px] text-body">
        Open to graduate roles, projects and a good conversation about code.
      </p>
      <a
        href={`mailto:${contact.email}`}
        className="glass inline-block px-[30px] py-4 rounded-full text-lg font-semibold transition-colors hover:bg-white/60 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-blue"
      >
        Get in touch
      </a>
      <div className="flex justify-center gap-6 mt-7 text-base">
        <a href={contact.github} target="_blank" rel="noopener noreferrer" className="text-body underline underline-offset-4 hover:text-ink">
          GitHub
        </a>
        <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-body underline underline-offset-4 hover:text-ink">
          LinkedIn
        </a>
      </div>
    </section>
  );
}
