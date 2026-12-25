import Link from "next/link";
import SectionHead from "./SectionHead";

const s = { fill: "none", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const items = [
  {
    t: "Operations & stock systems",
    d: "Stock, sales and approvals in one place. Keeps working when the network drops.",
    i: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M3 9h18M9 21V9" /></>,
  },
  {
    t: "WhatsApp & conversational AI",
    d: "Orders, reports and approvals on the app your customers already use all day.",
    i: <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.8-.9L3 20.5l1.5-4.6A8.4 8.4 0 1 1 21 11.5Z" />,
  },
  {
    t: "AI assistants & automation",
    d: "Answers customers and clears the routine work. Trained on your own business.",
    i: <><circle cx="12" cy="12" r="3.2" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2.1 2.1M16.9 16.9 19 19M19 5l-2.1 2.1M7.1 16.9 5 19" /></>,
  },
  {
    t: "Websites & web applications",
    d: "Fast on mobile data, easy to find in search, and yours to edit.",
    i: <path d="m9 8-5 4 5 4M15 8l5 4-5 4" />,
  },
];

export default function ServicesSummary() {
  return (
    <section id="services" className="border-t border-line bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-[88px]">
        <SectionHead
          eyebrow="Services"
          title="Four kinds of system, one way of building them"
          support="Start with the problem. The technology comes after."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <article
              key={it.t}
              className="flex flex-col gap-3 rounded-[18px] border border-line p-6 transition hover:border-brand hover:shadow-[0_18px_34px_-28px_rgba(75,0,110,.5)]"
            >
              <span className="grid h-10 w-10 place-items-center rounded-[11px] bg-soft">
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] stroke-brand" {...s}>{it.i}</svg>
              </span>
              <h3 className="text-[16.5px] leading-snug">{it.t}</h3>
              <p className="text-[13.5px] leading-relaxed text-muted">{it.d}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 font-semibold transition hover:border-brand"
          >
            How we build, and what it costs
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 stroke-current" fill="none" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h13M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}