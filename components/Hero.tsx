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
    <section id="top" className="relative overflow-hidden">
      <div className="relative z-10 mx-auto max-w-6xl px-5 pt-12 lg:px-8 lg:pt-[76px]">
        <p className="inline-flex items-center gap-[7px] rounded-lg bg-soft px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.17em] text-brand">
          <svg viewBox="0 0 24 24" className="h-3 w-3 stroke-current" fill="none" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="14" rx="2" />
            <path d="M8 20h8" />
          </svg>
          Technology Solutions Company
        </p>

        <h1 className="mt-5 max-w-[15ch] text-[clamp(36px,5.5vw,62px)] leading-[1.1] tracking-[-0.036em]">
          Technology that moves businesses <span className="text-bright">forward</span>
        </h1>

        <p className="mt-4 max-w-[46ch] text-[15.5px] leading-[1.72] text-muted">
          We build the software businesses run on — and we build it to work here.
        </p>

        <div className="mt-6 flex flex-wrap gap-2.5">
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 font-semibold text-white transition hover:brightness-[1.35]"
          >
            Tell us your problem
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 stroke-current" fill="none" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h13M13 6l6 6-6 6" />
            </svg>
          </Link>
          <Link
            href="#services"
            className="rounded-full border border-line px-6 py-3.5 font-semibold transition hover:border-brand hover:text-brand"
          >
            What we do
          </Link>
        </div>

        <div className="mt-[30px] flex max-w-[580px] flex-wrap border-t border-line pt-[18px]">
          {stats.map(([n, label]) => (
            <div key={label} className="min-w-[112px] flex-1 pr-[18px]">
              <b className="block text-[22px] font-semibold tabular-nums tracking-[-0.04em] text-brand">{n}</b>
              <span className="mt-1 block font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">{label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="dotfield relative mt-10 pb-12 lg:mt-[52px] lg:pb-20">
        <div className="relative z-10 mx-auto max-w-6xl px-5 lg:px-8">
          <SystemPreview />
          <p className="mx-auto mt-[18px] max-w-[62ch] text-center text-[13px] leading-relaxed text-muted">
            <b className="font-semibold text-brand">Try it — switch the network off</b> and watch what the
            system does. Live previews with sample data, not real customer accounts.
          </p>
        </div>
      </div>
    </section>
  );
}