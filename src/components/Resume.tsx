import Image from "next/image";
import { contact, education, experience, skillGroups, type Entry } from "@/data/resume";

const stripes = ["bg-[#6b7f96]", "bg-[#94a8bc]", "bg-[#c3d0dc]"];

function Group({ title, stripe, children }: { title: string; stripe: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-[clamp(19px,1.7vw,22px)] font-semibold tracking-[-0.015em]">{title}</h3>
      <div aria-hidden="true" className={`mt-1.5 mb-5 h-2.5 skew-x-[45deg] ${stripe}`} />
      {children}
    </div>
  );
}

function Rows({ entries }: { entries: Entry[] }) {
  return (
    <ul className="grid gap-4">
      {entries.map(({ title, place, dates }) => (
        <li key={title} className="flex justify-between gap-6">
          <div>
            <p className="text-lg font-semibold leading-snug">{title}</p>
            <p className="text-muted">{place}</p>
          </div>
          <p className="shrink-0 pt-0.5 text-[15px] tabular-nums text-muted">{dates}</p>
        </li>
      ))}
    </ul>
  );
}

export default function Resume() {
  return (
    <section id="resume" className="relative py-20 lg:py-28">
      <div className="mx-auto grid w-[min(1200px,100%-40px)] items-start gap-12 lg:grid-cols-[1fr_1.9fr]">
        <div className="relative lg:self-stretch">
          <div className="relative z-10 py-10 lg:py-0">
            <h2 className="text-[clamp(36px,4vw,48px)] font-bold leading-none tracking-[-0.035em]">Resume</h2>
            <a href={contact.cv} download className="plate plate-red mt-8 ml-2 inline-block">Download PDF</a>
          </div>
          <Image
            src="/saimon-portrait.webp"
            alt="Saimon in a dark knitted jumper"
            width={731}
            height={1433}
            sizes="(min-width: 1024px) 420px, 190px"
            className="pointer-events-none absolute right-0 bottom-0 w-[36%] max-w-[126px] mask-b-from-60% mask-b-to-100% lg:right-auto lg:-bottom-16 lg:left-0 lg:w-[84%] lg:max-w-none"
          />
        </div>
        <div className="grid gap-12">
          <Group title="Education" stripe={stripes[0]}><Rows entries={education} /></Group>
          <Group title="Experience" stripe={stripes[1]}><Rows entries={experience} /></Group>
          <Group title="Skills" stripe={stripes[2]}>
            <div className="grid gap-3">
              {skillGroups.map(({ label, items }) => (
                <p key={label} className="text-lg leading-snug">{items.join(", ")}</p>
              ))}
            </div>
          </Group>
        </div>
      </div>
    </section>
  );
}
