import { contact, education, experience, projects, skillGroups, type Entry } from "@/data/resume";

function Heading({ children }: { children: React.ReactNode }) {
  return <h3 className="mb-1.5 text-[15px] font-semibold text-muted">{children}</h3>;
}

function Rows({ entries }: { entries: Entry[] }) {
  return (
    <ul>
      {entries.map((entry) => (
        <li key={entry.title} className="flex justify-between gap-6 py-4 border-t border-ink/8">
          <div>
            <p className="text-lg font-semibold">{entry.title}</p>
            <p className="mt-0.5 text-base text-body">{entry.place}</p>
            {entry.detail && <p className="mt-1 text-[15px] text-muted">{entry.detail}</p>}
          </div>
          <p className="text-[15px] text-muted whitespace-nowrap">{entry.dates}</p>
        </li>
      ))}
    </ul>
  );
}

export default function Resume() {
  return (
    <section id="resume" className="relative mx-auto w-[min(1200px,100%-40px)] py-16 md:py-20">
      <div className="flex flex-wrap justify-between items-end gap-6 mb-7">
        <h2 className="text-[clamp(40px,5vw,52px)] font-bold leading-[1.05] tracking-[-0.03em]">Resume</h2>
        <a
          href={contact.cv}
          download
          className="px-[22px] py-3 rounded-full bg-ink text-white text-[17px] leading-tight transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-blue"
        >
          Download PDF
        </a>
      </div>

      <div className="glass flex flex-col gap-9 px-6 py-8 md:px-12 md:py-11 rounded-[32px]">
        <div className="grid gap-9 md:grid-cols-2 md:gap-12">
          <div>
            <Heading>Education</Heading>
            <Rows entries={education} />
          </div>
          <div>
            <Heading>Experience</Heading>
            <Rows entries={experience} />
          </div>
        </div>

        <div>
          <Heading>Projects</Heading>
          <div className="grid md:grid-cols-2 md:gap-x-12">
            <Rows entries={projects.slice(0, Math.ceil(projects.length / 2))} />
            <Rows entries={projects.slice(Math.ceil(projects.length / 2))} />
          </div>
        </div>

        <div>
          <Heading>Skills</Heading>
          <div className="flex flex-col gap-5 mt-3.5">
            {skillGroups.map((group) => (
              <div key={group.label} className="flex flex-col gap-2.5 md:flex-row md:items-baseline md:gap-6">
                <p className="md:w-36 shrink-0 text-sm text-muted">{group.label}</p>
                <ul className="flex flex-wrap gap-2.5">
                  {group.items.map((item) => (
                    <li key={item} className="glass px-3.5 py-2 rounded-full text-[15px]">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
