import SectionHead from "./SectionHead";

export default function Talent() {
  return (
    <section id="talent" className="border-t border-line bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-[88px]">
        <SectionHead
          eyebrow="Talent & innovation"
          title="Building the next generation of technology builders"
          support="Good systems need people who can build them. That work has its own home."
        />

        <div className="mt-12 grid items-stretch gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <article className="rounded-[18px] border border-line p-8">
            <p className="text-[15.5px] leading-relaxed text-muted">
              Through our collaboration with{" "}
              <a
                href="https://matafrika.com"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-brand underline decoration-gold decoration-2 underline-offset-4"
              >
                MAT Afrika
              </a>
              , we support the development of young people who use AI and modern technology to build practical solutions
              to real problems.
            </p>
            <p className="mt-4 text-[15.5px] leading-relaxed text-muted">
              They learn by building. Not exercises — actual systems, scoped against actual business problems, reviewed
              by people who have shipped before. The ones who can build well get paid work on Rybranda projects.
            </p>
            <a
              href="https://matafrika.com"
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 font-semibold transition hover:border-brand"
            >
              Visit MAT Afrika
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 stroke-current" fill="none" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </a>
          </article>

          <article className="flex flex-col justify-center gap-5 rounded-[18px] bg-deep p-8 text-white">
            <div>
              <p className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-gold">MAT Afrika</p>
              <p className="mt-2 text-[17px] leading-snug">Develops the people.</p>
            </div>
            <div className="h-px bg-white/15" />
            <div>
              <p className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-gold">Rybranda</p>
              <p className="mt-2 text-[17px] leading-snug">Builds the technology, and provides the work.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}