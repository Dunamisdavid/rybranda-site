import SectionHead from "./SectionHead";

type Panel =
  | { head: string; kind: "bars"; rows: [string, number][] }
  | { head: string; kind: "list" | "chips"; rows: string[] };

type Service = { title: string; body: string; tags: string[]; icon: React.ReactNode; panel: Panel };

const s = { fill: "none", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const services: Service[] = [
  {
    title: "Operations & stock systems",
    body: "Stock, sales and approvals in one place. Keeps working when the network drops.",
    tags: ["Offline-first", "Multi-site"],
    icon: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M3 9h18M9 21V9" /></>,
    panel: {
      head: "Data migration",
      kind: "bars",
      rows: [["Opening stock", 100], ["Supplier records", 86], ["Price history", 64], ["Customer list", 38]],
    },
  },
  {
    title: "WhatsApp & conversational AI",
    body: "Orders, reports and approvals on the app your customers already use all day.",
    tags: ["WhatsApp API", "Approvals"],
    icon: <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.8-.9L3 20.5l1.5-4.6A8.4 8.4 0 1 1 21 11.5Z" />,
    panel: {
      head: "Live flows",
      kind: "list",
      rows: ["Close-of-day report", "Approve by reply", "Low-stock alert", "Order confirmation", "Delivery update"],
    },
  },
  {
    title: "AI assistants & automation",
    body: "Answers customers and clears the routine work. Trained on your own business.",
    tags: ["RAG", "Escalation"],
    icon: <><circle cx="12" cy="12" r="3.2" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2.1 2.1M16.9 16.9 19 19M19 5l-2.1 2.1M7.1 16.9 5 19" /></>,
    panel: {
      head: "Handled automatically",
      kind: "chips",
      rows: ["Customer enquiries", "Reconciliation", "Document generation", "Scheduled reports", "Enquiry triage", "Data entry", "Follow-ups"],
    },
  },
  {
    title: "Websites & web applications",
    body: "Fast on mobile data, easy to find in search, and yours to edit.",
    tags: ["Next.js", "SEO", "CMS"],
    icon: <path d="m9 8-5 4 5 4M15 8l5 4-5 4" />,
    panel: {
      head: "Every site ships with",
      kind: "list",
      rows: ["Domain & hosting in your name", "Mobile-first, fast on 3G", "Search-engine ready", "Editable without a developer", "Staff training & handover"],
    },
  },
];

function Tick() {
  return (
    <svg viewBox="0 0 24 24" className="h-[15px] w-[15px] flex-none stroke-ok" fill="none" strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" /><path d="m8.5 12 2.4 2.4L16 9.6" />
    </svg>
  );
}

export default function Services() {
  return (
    <section id="services" className="bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-[88px]">
        <SectionHead
          eyebrow="Services"
          title="Four kinds of system, one way of building them"
          support="Start with the problem. The technology comes after."
        />

        <div className="mt-13 grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-0">
          {services.map((sv, i) => (
            <article
              key={sv.title}
              className={[
                "flex min-w-0 flex-col sm:px-5",
                i === 0 ? "sm:pl-0 lg:pl-0" : "sm:border-l sm:border-line",
                i === 2 ? "sm:border-l-0 sm:pl-0 lg:border-l lg:border-line lg:pl-5" : "",
                i === 1 || i === 3 ? "lg:border-l lg:border-line" : "",
                i === 3 ? "lg:pr-0" : "",
              ].join(" ")}
            >
              <span className="mb-[17px] grid h-10 w-10 place-items-center rounded-[11px] bg-soft">
                <svg viewBox="0 0 24 24" className="h-[19px] w-[19px] stroke-brand" {...s}>{sv.icon}</svg>
              </span>

              <h3 className="flex min-h-[2.4em] items-start text-[17px]">{sv.title}</h3>
              <p className="mt-2.5 text-[13.7px] leading-relaxed text-muted">{sv.body}</p>

              <div className="mb-[26px] mt-3.5 flex flex-wrap gap-1.5">
                {sv.tags.map((t) => (
                  <span key={t} className="rounded-full border border-line px-2.5 py-[3px] font-mono text-[9.5px] uppercase tracking-wide text-bright">
                    {t}
                  </span>
                ))}
              </div>

              {/* fades off the bottom — .bleed is in globals.css */}
              <div className="bleed mt-auto h-[172px] overflow-hidden rounded-t-[13px] border border-b-0 border-line bg-white">
                <div className="border-b border-line px-3.5 py-2.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">
                  {sv.panel.head}
                </div>
                <div className="p-3.5">
                  {sv.panel.kind === "bars" && (
                    <div className="grid gap-3">
                      {sv.panel.rows.map(([label, pct]) => (
                        <div key={label}>
                          <p className="mb-1.5 flex justify-between gap-2.5 text-xs">
                            <b>{label}</b>
                            <span className="font-mono text-[10.5px] text-muted">{pct}%</span>
                          </p>
                          <div className="h-[7px] overflow-hidden rounded-full bg-soft">
                            <i className="block h-full rounded-full bg-brand" style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {sv.panel.kind === "chips" && (
                    <div className="flex flex-wrap gap-[7px]">
                      {sv.panel.rows.map((r) => (
                        <span key={r} className="rounded-full border border-line px-2.5 py-[5px] font-mono text-[10px] text-muted">{r}</span>
                      ))}
                    </div>
                  )}

                  {sv.panel.kind === "list" && (
                    <div className="grid gap-2.5">
                      {sv.panel.rows.map((r) => (
                        <div key={r} className="flex min-w-0 items-center gap-2.5 text-[12.3px]"><Tick />{r}</div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}