import Link from "next/link";
import SystemPreview from "./SystemPreview";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="relative z-10 mx-auto max-w-6xl px-5 pt-12 lg:px-8 lg:pt-[76px]">
        <p className="inline-flex items-center gap-[7px] rounded-lg bg-soft px-3 py-1.5
                      font-mono text-[10px] font-medium uppercase tracking-[0.17em] text-brand">
          <svg viewBox="0 0 24 24" className="h-3 w-3 stroke-current" fill="none" strokeWidth={1.9}
               strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="14" rx="2" /><path d="M8 20h8" />
          </svg>
          Technology Solutions Company
        </p>

        <h1 className="mt-5 max-w-[15ch] text-[clamp(36px,5.5vw,62px)] leading-[1.1] tracking-[-0.036em]">
          Technology that moves businesses <span className="text-bright">forward</span>
        </h1>

        <p className="mt-4.5 max-w-[46ch] text-[15.5px] leading-[1.72] text-muted">
          Rybranda turns business problems into working systems — websites, operations platforms,
          WhatsApp automation, AI assistants and custom software for businesses, institutions and
          the teams that run them.
        </p>

        <div className="mt-6.5 flex flex-wrap gap-2.5">
          <Link href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5
                           font-semibold text-white transition hover:brightness-[1.35]">
            Tell us your problem
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 stroke-current" fill="none"
                 strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h13M13 6l6 6-6 6" />
            </svg>
          </Link>
          <Link href="#services"
                className="rounded-full border border-line px-6 py-3.5 font-semibold
                           transition hover:border-brand hover:text-brand">
            What we do
          </Link>
        </div>
      </div>

      {/* dot field carries the app panel; .dotfield lives in globals.css */}
      <div className="dotfield relative mt-10 pb-12 lg:mt-[52px] lg:pb-20">
        <div className="relative z-10 mx-auto max-w-6xl px-5 lg:px-8">
          <SystemPreview />
          <p className="mx-auto mt-4 max-w-[72ch] text-center font-mono text-[10px]
                        leading-relaxed text-muted">
            Interactive preview with sample data — the shape of a system we build, not a live
            customer account. Toggle the network to see the offline behaviour.
          </p>
        </div>
      </div>
    </section>
  );
}