import SectionHead from "./SectionHead";

type Industry = { title: string; body: string; evidence: string; icon: React.ReactNode };

const s = { fill: "none", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const industries: Industry[] = [
  {
    title: "Financial services & fintech",
    body: "Platform sites, customer assistants and the operational tooling behind them, built for teams whose users ask questions at every hour.",
    evidence: "Blockchain platform · WhatsApp assistant",
    icon: <><rect x="2" y="6" width="20" height="13" rx="2.5" /><path d="M2 10h20M6 15h4" /></>,
  },
  {
    title: "Insurance & regulatory",
    body: "Filing workflows, attestation screens and bulk document generation for organisations that answer to a regulator on a deadline.",
    evidence: "Returns workflows · Document automation",
    icon: <><path d="M12 3 4 7v6c0 4.4 3.3 7.6 8 8.5 4.7-.9 8-4.1 8-8.5V7Z" /><path d="m9 12 2 2 4-4.5" /></>,
  },
  {
    title: "Distribution & retail",
    body: "Stock, sales and reconciliation across branches that do not share a reliable connection — the work this page's preview is drawn from.",
    evidence: "Warehouse systems · Inventory & catalogue",
    icon: <><path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z" /><path d="M3 7.5 12 12l9-4.5M12 12v9" /></>,
  },
  {
    title: "Education & training",
    body: "Learning platforms with structured curricula, audio, practice and progress — built to work on the phones learners actually own.",
    evidence: "Language platform · Formation platform",
    icon: <><path d="m12 4 10 5-10 5L2 9z" /><path d="M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" /></>,
  },
  {
    title: "Fashion & lifestyle brands",
    body: "Brand sites and catalogues for labels where the look carries the business, built in phases so the site grows with the collection.",
    evidence: "Apparel brands · Multi-division house",
    icon: <><path d="M8 3 5.5 6 3 7.5V21h18V7.5L18.5 6 16 3l-2 2.5h-4L8 3Z" /><path d="M9 10h6" /></>,
  },
  {
    title: "Agriculture & export",
    body: "Platforms connecting producers to buyers, with the record-keeping an export buyer expects before they place an order.",
    evidence: "Agro-export platform · Produce sourcing",
    icon: <><path d="M12 21c5-3 8-6.7 8-11a8 8 0 0 0-16 0c0 4.3 3 8 8 11Z" /><path d="M12 12V7M9.5 9.5 12 12l2.5-2.5" /></>,
  },
];

export default function Industries() {
  return (
    <section id="industries" className="bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-28">
        <SectionHead
          eyebrow="Industries"
          title="Sectors we already understand"
          support="We take work outside these, but these are the places where we arrive already knowing the vocabulary, the regulators and the usual bottlenecks."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind) => (
            <article
              key={ind.title}
              className="flex min-w-0 flex-col gap-3 rounded-2xl border border-line p-5 transition hover:border-brand hover:shadow-[0_18px_34px_-30px_rgba(75,0,110,.5)]"
            >
              <span className="grid h-[38px] w-[38px] flex-none place-items-center rounded-[11px] bg-soft">
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] stroke-brand" {...s}>
                  {ind.icon}
                </svg>
              </span>
              <h3 className="text-base">{ind.title}</h3>
              <p className="text-[13.4px] leading-relaxed text-muted">{ind.body}</p>
              <p className="mt-auto border-t border-line pt-3 font-mono text-[9.5px] leading-relaxed text-bright">
                {ind.evidence}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}