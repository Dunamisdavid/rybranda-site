import Link from "next/link";
import SectionHead from "./SectionHead";

const problems = [
  {
    pain: "We don't know what stock we have until someone counts it",
    fix: "Operations system",
    note: "Stock, sales and approvals in one place, updated as the work happens.",
  },
  {
    pain: "Orders come in on WhatsApp and get lost",
    fix: "WhatsApp order capture",
    note: "Every order logged, confirmed and routed to the person who fulfils it.",
  },
  {
    pain: "Month-end reporting is two people and three days",
    fix: "Reporting automation",
    note: "The numbers pulled, reconciled and sent on a schedule. Exceptions flagged.",
  },
  {
    pain: "Customers ask the same five questions all day",
    fix: "AI assistant",
    note: "Answered from your own prices and policies. Anything unclear goes to a person.",
  },
  {
    pain: "Everything stops when the network drops",
    fix: "Offline-first build",
    note: "Staff keep working on the device. It reconciles when the line comes back.",
  },
  {
    pain: "Our website brings in no enquiries",
    fix: "Site with analytics wired in",
    note: "Fast on mobile data, easy to find, and you can see what it is doing.",
  },
];

export default function Problems() {
  return (
    <section id="services" className="border-t border-line bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-[88px]">
        <SectionHead
          eyebrow="What we fix"
          title="Which of these sounds like your week?"
          support="Each one has a standard build behind it — scoped and priced before we start, delivered in weeks rather than quarters."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((p) => (
            <article
              key={p.fix}
              className="flex flex-col rounded-[18px] border border-line p-7 transition hover:border-brand hover:shadow-[0_18px_34px_-28px_rgba(75,0,110,.5)]"
            >
              <p className="text-[17px] font-semibold leading-snug tracking-[-0.02em]">
                <span className="text-bright">&ldquo;</span>
                {p.pain}
                <span className="text-bright">&rdquo;</span>
              </p>

              <div className="mt-auto pt-6">
                <p className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.15em] text-gold-ink">
                  <svg viewBox="0 0 24 24" className="h-3 w-3 stroke-current" fill="none" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h13M13 6l6 6-6 6" />
                  </svg>
                  {p.fix}
                </p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{p.note}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 font-semibold transition hover:border-brand"
          >
            How we build them, and what it costs
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 stroke-current" fill="none" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h13M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}