import Link from "next/link";
import SectionHead from "./SectionHead";

const layers: [string, string, string][] = [
  ["01", "Getting the data in", "WhatsApp · offline app · spreadsheet import"],
  ["02", "One set of records", "PostgreSQL · queued writes · full history"],
  ["03", "Rules, alerts and answers", "thresholds · AI assistant · escalation to a person"],
  ["04", "Getting answers back out", "reports · dashboards · approvals · exports"],
];

const side = [
  {
    title: "Built for weak networks",
    body: "Entries save on the device and send themselves when the network returns.",
    points: ["Device-first writes", "Replayable queue", "Conflict resolution on sync"],
  },
  {
    title: "Every change traceable",
    body: "Every change keeps its old value and its author. Nobody can edit the history — including us.",
    points: ["Before-and-after on every entry", "Immutable, exportable log", "Permissions per action"],
  },
];

const cardBase =
  "diamonds relative flex flex-col overflow-hidden rounded-[18px] border border-white/15 " +
  "bg-gradient-to-br from-white/[.09] to-white/[.02] p-6";

export default function KeyFeatures() {
  return (
    <section id="architecture" className="relative overflow-hidden bg-deep text-white">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)] bg-[length:56px_56px]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(46%_50%_at_74%_-6%,rgba(255,188,0,.17),transparent_70%),radial-gradient(44%_48%_at_6%_104%,rgba(140,48,190,.4),transparent_72%)]" />

      <div className="relative mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-[88px]">
        <SectionHead
          tone="deep"
          eyebrow="How we build"
          title="The same four layers behind every system"
          support="Whatever we are building, it is put together the same way."
        />

        <div className="mt-13 grid gap-4 lg:grid-cols-2">
          <article className={`${cardBase} lg:row-span-2`}>
            <h3 className="relative text-lg tracking-[-0.02em]">What every system is made of</h3>
            <p className="relative mt-2.5 max-w-[42ch] text-[13.6px] leading-relaxed text-white/65">
              The same four parts each time, so a small system can grow later without being rebuilt.
            </p>

            <div className="relative mt-5 grid gap-2.5">
              {layers.map(([n, name, detail]) => (
                <div key={n} className="flex min-w-0 items-center gap-3 rounded-[11px] border border-white/[.13] bg-white/[.04] px-3.5 py-3">
                  <span className="flex-none font-mono text-[9px] tracking-[0.1em] text-gold">{n}</span>
                  <div className="min-w-0 flex-1">
                    <b className="block text-[13px] font-semibold">{name}</b>
                    <span className="mt-[3px] block font-mono text-[10px] text-white/55">{detail}</span>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="#contact"
              className="relative mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-gold px-6 py-3.5 font-semibold text-deep transition hover:brightness-[1.07]"
            >
              Talk through your system
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 stroke-current" fill="none" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h13M13 6l6 6-6 6" />
              </svg>
            </Link>
          </article>

          {side.map((c) => (
            <article key={c.title} className={cardBase}>
              <h3 className="relative text-lg tracking-[-0.02em]">{c.title}</h3>
              <p className="relative mt-2.5 max-w-[42ch] text-[13.6px] leading-relaxed text-white/65">{c.body}</p>
              <div className="relative mt-[18px] grid gap-2">
                {c.points.map((p) => (
                  <span key={p} className="flex min-w-0 items-center gap-2.5 font-mono text-[10.5px] text-white/75">
                    <i className="h-1 w-1 flex-none rounded-full bg-gold" />
                    {p}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}