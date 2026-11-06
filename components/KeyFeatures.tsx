import Link from "next/link";
import SectionHead from "./SectionHead";

const layers = [
  ["01", "Capture",      "WhatsApp · offline web app · CSV import"],
  ["02", "Core",         "PostgreSQL · queued writes · audit trail"],
  ["03", "Intelligence", "Rules · LLM over your data · escalation"],
  ["04", "Delivery",     "Reports · dashboards · approvals · exports"],
];

const side = [
  {
    title: "Built for weak networks",
    body: "Writes land on the device first and replay in order when the connection returns, so a day of trading is never lost to an outage.",
    points: ["Device-first writes", "Replayable queue", "Conflict resolution on sync"],
  },
  {
    title: "Decisions you can defend",
    body: "Rules run first and models only where they genuinely help. Anything uncertain goes to a named person instead of being guessed.",
    points: ["Deterministic rules engine", "Human escalation path", "Exportable decision log"],
  },
];

export default function KeyFeatures() {
  return (
    <section id="architecture" className="relative overflow-hidden bg-deep text-white">
      <div className="pointer-events-none absolute inset-0
                      bg-[linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)]
                      bg-[length:56px_56px]" />
      <div className="pointer-events-none absolute inset-0
                      bg-[radial-gradient(46%_50%_at_74%_-6%,rgba(255,188,0,.17),transparent_70%),radial-gradient(44%_48%_at_6%_104%,rgba(140,48,190,.4),transparent_72%)]" />

      <div className="relative mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-28">
        <SectionHead
          tone="deep"
          eyebrow="Key features"
          title="Control and manage everything on one platform"
          support="Every Rybranda system is assembled from the same four layers. Knowing which layer a problem sits in is most of the work."
        />

        <div className="mt-13 grid gap-4 lg:grid-cols-2">
          {/* tall card spans both rows */}
          <article className="diamonds relative flex flex-col overflow-hidden rounded-[18px] border
                              border-white/15 bg-gradient-to-br from-white/[.09] to-white/[.02] p-7 lg:row-span-2">
            <h3 className="text-lg tracking-tight">The four-layer build</h3>
            <p className="mt-2.5 max-w-[42ch] text-[13.6px] leading-relaxed text-white/65">
              One architecture behind every engagement, so a system that starts as stock
              tracking can grow into procurement without being rewritten.
            </p>

            <div className="mt-5 grid gap-2.5">
              {layers.map(([n, name, detail]) => (
                <div key={n} className="flex min-w-0 items-center gap-3 rounded-xl border
                                        border-white/15 bg-white/[.04] px-3.5 py-3">
                  <span className="flex-none font-mono text-[9px] tracking-widest text-gold">{n}</span>
                  <div className="min-w-0 flex-1">
                    <b className="block text-[13px] font-semibold">{name}</b>
                    <span className="mt-0.5 block font-mono text-[10px] text-white/55">{detail}</span>
                  </div>
                </div>
              ))}
            </div>

            <Link href="#contact"
                  className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-gold px-6 py-3.5
                             font-semibold text-deep transition hover:brightness-[1.07]">
              Get started
            </Link>
          </article>

          {side.map((c) => (
            <article key={c.title}
                     className="diamonds relative flex flex-col overflow-hidden rounded-[18px] border
                                border-white/15 bg-gradient-to-br from-white/[.09] to-white/[.02] p-7">
              <h3 className="text-lg tracking-tight">{c.title}</h3>
              <p className="mt-2.5 max-w-[42ch] text-[13.6px] leading-relaxed text-white/65">{c.body}</p>
              <div className="mt-auto grid gap-2 pt-6">
                {c.points.map((p) => (
                  <span key={p} className="flex min-w-0 items-center gap-2.5 font-mono text-[10.5px] text-white/75">
                    <i className="h-1 w-1 flex-none rounded-full bg-gold" />{p}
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