import SectionHead from "./SectionHead";
import ArcMark from "./ArcMark";

const models = [
  {
    idx: "Engagement 01",
    name: "Diagnostic",
    body: "A short, paid review of one process. You get a written scope, costed options and a straight recommendation — sometimes that is to build less, or nothing.",
    best: "You know something is wrong but not yet what to build.",
  },
  {
    idx: "Engagement 02",
    name: "Build",
    body: "Fixed scope, fixed price, delivered in stages. You approve each stage, and you have working software from the first one.",
    best: "The problem is defined and you want it solved to a date.",
  },
  {
    idx: "Engagement 03",
    name: "Retained",
    body: "An agreed block of engineering time each month. Priority response, and no haggling over small changes.",
    best: "You already run systems that need to keep moving.",
  },
];

const rows: [string, string][] = [
  ["First response", "1 working day"],
  ["Scope & price", "Before we build"],
  ["Client references", "On request"],
];

export default function Engagement() {
  return (
    <section id="engagement" className="bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-[88px]">
        <SectionHead
          eyebrow="Engagement"
          title="How we work together"
          support="Three ways to begin. Each one ends with something written down."
        />

        <div className="mt-12 grid items-stretch gap-4 lg:grid-cols-[0.82fr_2.18fr]">
          <div className="relative flex flex-col gap-4 overflow-hidden rounded-[18px] bg-deep p-7 text-white">
            <ArcMark className="absolute -bottom-[70px] -left-[58px] h-56 w-56 opacity-25" width={7} />

            <p className="relative text-[clamp(38px,5.4vw,54px)] font-semibold leading-none tracking-[-0.045em] text-gold">
              20+
              <em className="mt-2.5 block font-mono text-[10.5px] font-normal not-italic uppercase tracking-[0.16em] text-white/60">
                Websites &amp; systems delivered
              </em>
            </p>

            <p className="relative text-sm leading-relaxed text-white/75">
              Company sites, platforms, assistants and internal tools, across five sectors.
            </p>

            <div className="relative mt-auto grid gap-3">
              {rows.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-3 border-t border-white/15 pt-3 text-[13px]">
                  <span className="text-white/60">{k}</span>
                  <b className="font-semibold tabular-nums">{v}</b>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {models.map((m) => (
              <article
                key={m.name}
                className="flex min-w-0 flex-col gap-3 rounded-[18px] border border-line p-6 transition hover:border-brand hover:shadow-[0_18px_34px_-28px_rgba(75,0,110,.5)]"
              >
                <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-gold-ink">{m.idx}</p>
                <h3 className="text-lg">{m.name}</h3>
                <p className="text-[13.5px] leading-relaxed text-muted">{m.body}</p>
                <p className="mt-auto border-t border-line pt-3.5 text-[12.5px] leading-snug text-muted">
                  <b className="mb-1.5 block font-mono text-[9px] font-normal uppercase tracking-[0.14em] text-gold-ink">
                    Best when
                  </b>
                  {m.best}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}