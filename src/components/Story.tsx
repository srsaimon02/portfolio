import { story } from "@/data/resume";

export default function Story() {
  const nowIndex = story.findIndex((step) => step.now);
  const blueStop = `${((nowIndex + 0.5) / story.length) * 100}%`;

  return (
    <section id="story" className="relative px-5 pt-28 pb-16 md:px-10 md:pt-32 md:pb-20">
      <p className="text-center text-[17px] text-muted">My story</p>
      <h2 className="mt-2.5 mb-14 md:mb-16 text-center text-[clamp(40px,5vw,52px)] font-bold leading-[1.05] tracking-[-0.03em]">
        How I got here
      </h2>

      <div className="relative mx-auto max-w-[1000px]">
        <div
          aria-hidden="true"
          style={{ "--stop": blueStop } as React.CSSProperties}
          className="absolute top-0 bottom-0 left-[9px] md:left-1/2 w-0.5 md:-translate-x-px bg-[linear-gradient(180deg,#1a9cf0_0%,#1a9cf0_var(--stop),rgba(29,29,31,0.12)_calc(var(--stop)+8%))]"
        />

        <ol className="spotlight relative flex flex-col gap-9">
          {story.map((step, i) => {
            const right = i % 2 === 1;
            return (
              <li key={step.title} className="grid grid-cols-[20px_1fr] md:grid-cols-[minmax(0,1fr)_80px_minmax(0,1fr)] items-center gap-x-5 md:gap-x-0">
                <div className={`md:col-start-2 md:row-start-1 flex justify-center`}>
                  <span
                    aria-hidden="true"
                    className={[
                      "size-5 rounded-full border-4 border-paper",
                      step.future ? "bg-ink/20" : "bg-brand-blue",
                      step.now ? "shadow-[0_0_0_6px_rgba(26,156,240,0.18),0_0_24px_rgba(26,156,240,0.6)]" : "",
                    ].join(" ")}
                  />
                </div>

                <div className={`md:row-start-1 flex ${right ? "md:col-start-3 md:justify-start" : "md:col-start-1 md:justify-end"}`}>
                  <article className="glass spotlight-item w-full max-w-[440px] px-[30px] py-7 rounded-3xl">                    <div className="flex items-center gap-2.5 mb-2.5">
                      {step.now && (
                        <span className="px-2.5 py-1 rounded-full bg-brand-blue text-white text-[13px] font-semibold">Now</span>
                      )}
                      <span className="text-[13px] font-medium text-muted">{step.period}</span>
                    </div>
                    <h3 className="mb-2 text-2xl font-semibold leading-[1.15]">{step.title}</h3>
                    <p className="text-[17px] leading-normal text-body">{step.text}</p>
                  </article>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
