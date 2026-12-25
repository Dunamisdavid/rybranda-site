import Link from "next/link";
import SystemPreview from "./SystemPreview";

const stats: [string, string][] = [
  ["20+", "Systems built"],
  ["8", "Years"],
  ["5", "Sectors"],
  ["Abuja", "Nationwide"],
];

export default function Hero() {
  return (
    <section id="top" className="bg-white">
      <div className="mx-auto max-w-6xl px-5 pb-14 pt-14 lg:px-8 lg:pb-[72px] lg:pt-20">
        <p className="inline-flex items-center gap-2 rounded-lg bg-soft px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.17em] text-brand">
          <svg viewBox="0 0 24 24" className="h-3 w-3 stroke-current" fill="none" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
            <path d="m13 2-9 12h7l-2 8 9-12h-7z" />
          </svg>
          Technology company · Abuja, Nigeria
        </p>

        <h1 className="mt-5 max-w-[16ch] text-[clamp(34px,6.2vw,66px)] leading-[1.06]">
          Technology that moves businesses <span className="text-bright">forward</span>
        </h1>

        <p className="mt-5 max-w-[52ch] text-[17px] leading-relaxed text-muted">
          We build systems for businesses — and products of our own.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 font-semibold text-white transition hover:bg-bright"
          >
            Get a proposal
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 stroke-current" fill="none" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h13M13 6l6 6-6 6" />
            </svg>
          </Link>
          <Link
            href="/work"
            className="inline-flex items-center rounded-full border border-line px-6 py-3.5 font-semibold transition hover:border-brand"
          >
            See what we have built
          </Link>
        </div>

        <div className="mt-11 grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-line bg-line sm:grid-cols-4">
          {stats.map(([v, k]) => (
            <div key={k} className="bg-white px-5 py-4">
              <p className="text-[25px] font-semibold leading-none tracking-[-0.04em] text-brand">{v}</p>
              <p className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">{k}</p>
            </div>
          ))}
        </div>

        <div className="dotfield relative mt-10 rounded-[22px] p-3 sm:p-5">
          <SystemPreview />
        </div>

        <p className="mt-4 text-center text-[12.5px] text-muted">
          <b className="font-semibold text-brand">Try it — switch the network off</b> and watch what the system does. Live
          previews with sample data, not real customer accounts.
        </p>
      </div>
    </section>
  );
}