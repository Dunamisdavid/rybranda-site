import SectionHead from "./SectionHead";
import Icon from "./Icon";

const services = [
    {
        title: "Operations & stock systems",
        icon: "box",
        body: "Stock, sales, records and approvals in one place, built so non-technical staff can run them and a dropped network never costs a day's data.",
        tags: ["Offline-first", "Multi-site"],
        panel: {
            head: "Data migration", kind: "bars" as const,
            rows: [["Opening stock", 100], ["Supplier records", 86], ["Price history", 64]]
        },
    },
    {
        title: "WhatsApp & conversational AI",
        icon: "chat",
        body: "Ordering, reporting, support and approvals on the channel your customers and staff already open fifty times a day.",
        tags: ["WhatsApp API", "Approvals"],
        panel: {
            head: "Live flows", kind: "list" as const,
            rows: ["Close-of-day report", "Low-stock alert", "Order confirmation", "Approve by reply"]
        },
    },
    {
        title: "AI assistants & automation",
        icon: "spark",
        body: "Assistants trained on your own knowledge, and the routine work behind them — reports, reconciliations, documents — handled by software that does not forget.",
        tags: ["RAG", "Escalation"],
        panel: {
            head: "Handled automatically", kind: "chips" as const,
            rows: ["Customer enquiries", "Document generation", "Reconciliation",
                "Scheduled reports", "Enquiry triage", "Data entry"]
        },
    },
    {
        title: "Websites & web applications",
        icon: "code",
        body: "Company sites, brand sites, portals and web platforms — built to load fast on mobile data, rank properly in search, and stay editable by your own team.",
        tags: ["Next.js", "SEO", "CMS"],
        panel: {
            head: "Every site ships with", kind: "list" as const,
            rows: ["Mobile-first, fast on 3G", "Search-engine ready",
                "Editable without a developer", "Domain & hosting in your name"]
        },
    },
];

export default function Services() {
    return (
        <section id="services" className="bg-white">
            <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-28">
                <SectionHead
                    eyebrow="Services"
                    title="Four kinds of system, one way of building them"
                    support="Every engagement starts with the problem, never the technology. Most combine two of these."
                />

                <div className="mt-13 grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-0">
                    {services.map((s, i) => (
                        <article key={s.title}
                            className={`flex min-w-0 flex-col sm:px-5 lg:px-5
                                 ${i === 0 ? "sm:pl-0 lg:border-l-0 lg:pl-0" : "sm:border-l sm:border-line"}
                                 ${i === 2 ? "sm:border-l-0 sm:pl-0 lg:border-l lg:pl-5" : ""}
                                 ${i === 3 ? "lg:pr-0" : ""}`}>
                            <span className="mb-[17px] grid h-10 w-10 place-items-center rounded-[11px] bg-soft">
                                <Icon name={s.icon} />
                            </span>
                            <h3 className="text-[17px]">{s.title}</h3>
                            <p className="mt-2.5 text-[13.7px] leading-relaxed text-muted">{s.body}</p>
                            <div className="mt-3.5 flex flex-wrap gap-1.5">
                                {s.tags.map((t) => (
                                    <span key={t} className="rounded-full border border-line px-2.5 py-[3px]
                                           font-mono text-[9.5px] uppercase tracking-wide text-bright">{t}</span>
                                ))}
                            </div>

                            {/* the panel bleeds off the bottom of the column — .bleed is in globals.css */}
                            <div className="bleed mt-6 h-[168px] overflow-hidden rounded-t-[13px] border
                              border-b-0 border-line bg-white">
                                <div className="border-b border-line px-3.5 py-2.5 font-mono text-[9.5px]
                                uppercase tracking-[0.12em] text-muted">{s.panel.head}</div>
                                <div className="p-3.5">
                                    {s.panel.kind === "bars" && (
                                        <div className="grid gap-3">
                                            {(s.panel.rows as [string, number][]).map(([label, pct]) => (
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
                                    {s.panel.kind === "chips" && (
                                        <div className="flex flex-wrap gap-[7px]">
                                            {(s.panel.rows as string[]).map((r) => (
                                                <span key={r} className="rounded-full border border-line px-2.5 py-[5px]
                                                 font-mono text-[10px] text-muted">{r}</span>
                                            ))}
                                        </div>
                                    )}
                                    {s.panel.kind === "list" && (
                                        <div className="grid gap-2.5">
                                            {(s.panel.rows as string[]).map((r) => (
                                                <div key={r} className="flex min-w-0 items-center gap-2.5 text-[12.3px]">
                                                    <svg viewBox="0 0 24 24" className="h-[15px] w-[15px] flex-none stroke-ok"
                                                        fill="none" strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round">
                                                        <circle cx="12" cy="12" r="9" /><path d="m8.5 12 2.4 2.4L16 9.6" />
                                                    </svg>
                                                    {r}
                                                </div>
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