import Link from "next/link";
import ArcMark from "./ArcMark";

const proof = [
  {
    k: "Live on WhatsApp",
    t: "A business assistant answering customer enquiries",
    d: "Trained on one company's own prices, stock and policies. Anything it is unsure of goes to a named person instead of being guessed.",
  },
  {
    k: "In production",
    t: "Thousands of records into finished documents",
    d: "A bulk converter that turns CSV exports into formatted Word files. A day of manual work became a single upload.",
  },
  {
    k: "Inside every build",
    t: "Rules, alerts and escalation",
    d: "Thresholds that notice before a person does, and a clear hand-off to a human the moment confidence drops.",
  },
];

export default function AiBand() {
  return (
    <section id="ai" className="relative overflow-hidden bg-deep text-white">
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(60deg,rgba(255,255,255,.05)_0_1px,transparent_1px_64px)]"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(44%_60%_at_18%_-12%,rgba(160,60,210,.45),transparent_70%),radial-gradient(34%_46%_at_92%_104%,rgba(255,188,0,.17),transparent_72%)]"
      />
      <ArcMark className="pointer-events-none absolute -right-24 top-10 h-80 w-80 opacity-[0.13]" width={6} />

      <div className="relative mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-[96px]">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-gold">AI &amp; automation</p>
            <h2 className="mt-4 max-w-[15ch] text-[clamp(28px,4.4vw,46px)] leading-[1.12]">
              AI that does the work, not a demo
            </h2>
            <p className="mt-4 max-w-[46ch] text-[15.5px] leading-relaxed text-white/65">
              Most AI shown to Nigerian businesses is a chat window bolted onto a website. What actually pays for itself is
              narrower: the task a person repeats forty times a day, automated against your own data, with a human in the
              loop where it matters.
            </p>
            <p className="mt-4 max-w-[46ch] text-[15.5px] leading-relaxed text-white/65">
              We will tell you when a process is not worth automating. That answer costs you nothing and saves the budget.
            </p>
            <Link
              href="/ai"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 font-semibold text-deep transition hover:brightness-[1.07]"
            >
              Where AI actually pays
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 stroke-current" fill="none" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h13M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>

          <div className="grid gap-3">
            {proof.map((p) => (
              <article key={p.t} className="rounded-[16px] border border-white/12 bg-white/[0.04] p-6">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-gold">{p.k}</p>
                <h3 className="mt-2.5 text-[16.5px] leading-snug">{p.t}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-white/60">{p.d}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}