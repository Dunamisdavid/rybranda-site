import SectionHead from "./SectionHead";

export default function Demo() {
  return (
    <section id="demo" className="bg-soft">
      <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-28">
        <SectionHead
          eyebrow="Demo"
          title="Take a look at how we work"
          support="A short walkthrough of a system we built, from a sale recorded on the shop floor to the report that reaches the director."
        />

        <div className="mt-12 overflow-hidden rounded-[18px] border border-line bg-white">
          <div className="flex items-center gap-[7px] border-b border-line px-4 py-3">
            {[0, 1, 2].map((i) => <i key={i} className="block h-[9px] w-[9px] rounded-full bg-line" />)}
            <span className="ml-3 flex min-w-0 flex-1 items-center rounded-full bg-soft px-3 py-1
                             font-mono text-[9.5px] text-muted">
              rybranda.com/work/operations-system
            </span>
          </div>

          <div className="grid min-h-[330px] place-items-center
                          bg-[radial-gradient(circle_at_1px_1px,rgba(75,0,110,.13)_1px,transparent_0)]
                          bg-[length:22px_22px]">
            {/* REPLACE this block with the <video> once it is recorded */}
            <div className="max-w-[46ch] px-6 py-10 text-center">
              <span className="inline-flex items-center gap-[7px] rounded-full border border-dashed
                               border-gold px-3 py-1.5 font-mono text-[9.5px] uppercase
                               tracking-[0.14em] text-gold-ink">Placeholder</span>
              <h3 className="mt-4.5 text-[19px]">Walkthrough video goes here</h3>
              <p className="mt-2.5 text-[13.6px] leading-relaxed text-muted">
                Record a two-minute screen capture of a system you have already built — a sale
                entered, the network dropped, the report arriving on WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}