import ArcMark from "./ArcMark";
import SectionHead from "./SectionHead";

const models = [
  { idx: "Engagement 01", name: "Diagnostic",
    body: "A short, paid review of one process. You receive a written scope, costed options and a recommendation — including where the honest answer is to build less than you expected, or nothing at all.",
    best: "You know something is wrong but not yet what to build." },
  { idx: "Engagement 02", name: "Build",
    body: "Fixed scope, fixed price, delivered in stages. You approve each stage before the next begins, and you hold working software from the first one rather than the last.",
    best: "The problem is defined and you want it solved to a date." },
  { idx: "Engagement 03", name: "Retained",
    body: "An agreed monthly allocation of engineering time, with priority response and no negotiation over every small change. Training and handover are included, not billed as extras.",
    best: "You already run systems that need to keep moving." },
];

export default function Engagement() {
  return (
    <section id="engagement" className="bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-28">
        <SectionHead
          eyebrow="Engagement"
          title="How we work together"
          support="Three ways to begin, depending on how well defined the problem already is. Each one ends with something written down — a scope, a price, a date."
        />

        <div className="mt-12 grid items-stretch gap-4 lg:grid-cols-[0.82fr_2.18fr]">
          <div className="relative flex flex-col gap-4 overflow-hidden rounded-[18px] bg-deep p-7 text-white">
            <ArcMark className="absolute -bottom-[70px] -left-[58px] h-56 w-56 opacity-25" width={7} />
            <p className="relative text-[clamp(38px,5.4vw,54px)] font-semibold leading-none
                          tracking-[-0.045em] text-gold">
              20+
              <em className="mt-2.5 block font-mono text-[10.5px] font-normal not-italic uppercase
                             tracking-[0.16em] text-white/60">Websites & systems delivered</em>
            </p>
            <p className="relative text-sm leading-relaxed text-white/75">
              Company sites, platforms, assistants and internal tools shipped across fintech,
              insurance, export, retail and education.
            </p>
            <div className="relative mt-auto grid gap-3">
              {[["Years building software", "8"], ["Sectors worked in", "5"],
                ["Client references", "On request"]].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-3 border-t border-white/15 pt-3 text-[13px]">
                  <span className="text-white/60">{k}</span>
                  <b className="font-semibold tabular-nums">{v}</b>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {models.map((m) => (
              <article key={m.name}
                       className="flex min-w-0 flex-col gap-3 rounded-[18px] border border-line p-6
                                  transition hover:border-brand
                                  hover:shadow-[0_18px_34px_-28px_rgba(75,0,110,.5)]">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-gold-ink">{m.idx}</p>
                <h3 className="text-lg">{m.name}</h3>
                <p className="text-[13.5px] leading-relaxed text-muted">{m.body}</p>
                <p className="mt-auto border-t border-line pt-3.5 text-[12.5px] leading-snug text-muted">
                  <b className="mb-1.5 block font-mono text-[9px] font-normal uppercase
                                tracking-[0.14em] text-gold-ink">Best when</b>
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