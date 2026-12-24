import Icon from "./Icon";
import SectionHead from "./SectionHead";

const schedule = [
    ["Daily", "Close of day — stock & sales", "To: Operations group · 4 recipients", "18:00"],
    ["Alert", "Any line below reorder level", "To: Purchasing · 2 recipients", "Instant"],
    ["Weekly", "Variance & damage summary", "To: Managing Director", "Mon 08:00"],
    ["Approval", "Purchase orders above ₦500,000", "Reply APPROVE or DECLINE", "On raise"],
];

const audit = [
    ["17:55", "Damage adjustment", "Tomato paste ctn", "21 → 19", "Chidi"],
    ["17:08", "Sale recorded", "Rice 50kg × 12", "38 → 26", "Ngozi"],
    ["16:41", "Goods received", "Groundnut oil 25L × 40", "0 → 40", "Chidi"],
    ["14:12", "Price updated", "Sugar 50kg", "₦62,000 → ₦64,500", "Admin"],
    ["09:30", "Permission granted", "Ngozi", "view → record sales", "Admin"],
];

function Tick() {
    return (
        <svg viewBox="0 0 24 24" className="mt-px h-[17px] w-[17px] flex-none stroke-brand"
            fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9" /><path d="m8.5 12 2.4 2.4L16 9.6" />
        </svg>
    );
}

export default function Practice() {
    return (
        <section id="practice" className="bg-white">
            <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-28">
                <SectionHead
                    eyebrow="In practice"
                    title="What our systems do once they are running"
                    support="Whatever the sector, two behaviours show up in everything we build. They are the difference between software people use and software people work around."
                />

                {/* block one: text left, panel right */}
                <div className="mt-14 grid items-center gap-9 lg:grid-cols-[0.9fr_1.1fr] lg:gap-[68px]">
                    <div>
                        <h3 className="max-w-[16ch] text-[clamp(21px,2.6vw,29px)] leading-tight">
                            Intelligent operations tracking
                        </h3>
                        <ul className="mt-6 grid gap-5.5">
                            <li className="grid min-w-0 grid-cols-[auto_1fr] gap-3.5">
                                <span className="grid h-[34px] w-[34px] flex-none place-items-center rounded-[10px] bg-soft">
                                    <Icon name="wifi" className="h-[17px] w-[17px] stroke-brand" />
                                </span>
                                <div>
                                    <b className="block text-[15px] font-semibold">Offline-first infrastructure</b>
                                    <p className="mt-[7px] text-[13.6px] leading-relaxed text-muted">
                                        Staff keep recording stock, sales and adjustments while the network is down;
                                        the system reconciles itself the moment it returns.
                                    </p>
                                </div>
                            </li>
                            <li className="grid min-w-0 grid-cols-[auto_1fr] gap-3.5">
                                <span className="grid h-[34px] w-[34px] flex-none place-items-center rounded-[10px] bg-soft">
                                    <Icon name="ledger" className="h-[17px] w-[17px] stroke-brand" />
                                </span>
                                <div>
                                    <b className="block text-[15px] font-semibold">Unified record of truth</b>
                                    <p className="mt-[7px] text-[13.6px] leading-relaxed text-muted">
                                        Every entry across every branch lands in one ledger, so the figure a manager
                                        sees in Abuja is the figure the store recorded in Owerri.
                                    </p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    <div className="min-w-0 overflow-hidden rounded-2xl border border-line bg-white
                          shadow-[0_24px_50px_-38px_rgba(26,7,38,.45)]">
                        <div className="flex items-center gap-2.5 border-b border-line px-4 py-3.5">
                            <span className="font-mono text-[10px] uppercase tracking-[0.13em] text-muted">
                                Scheduled delivery
                            </span>
                            <span className="ml-auto inline-flex items-center gap-1.5 font-mono text-[9.5px]
                               uppercase tracking-wider text-ok">
                                <i className="h-1.5 w-1.5 rounded-full bg-ok" />Active
                            </span>
                        </div>
                        <div className="grid gap-2.5 p-4">
                            {schedule.map(([tag, title, meta, when]) => (
                                <div key={title} className="flex min-w-0 items-center gap-3 rounded-xl border border-line px-3 py-3">
                                    <span className="flex-none rounded-full bg-soft px-2.5 py-1 font-mono text-[9.5px]
                                   uppercase tracking-wider text-brand">{tag}</span>
                                    <div className="min-w-0 flex-1">
                                        <b className="block text-[13px] font-semibold">{title}</b>
                                        <span className="mt-0.5 block text-[11.5px] text-muted">{meta}</span>
                                    </div>
                                    <span className="flex-none font-mono text-[10px] text-muted">{when}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* block two: panel left, text right (order swap on lg) */}
                <div className="mt-14 grid items-center gap-9 lg:grid-cols-[0.9fr_1.1fr] lg:gap-[68px]">
                    <div className="lg:order-2">
                        <h3 className="max-w-[16ch] text-[clamp(21px,2.6vw,29px)] leading-tight">
                            Automated system workflows
                        </h3>
                        <ul className="mt-6 grid gap-5.5">
                            <li className="grid min-w-0 grid-cols-[auto_1fr] gap-3.5">
                                <span className="grid h-[34px] w-[34px] flex-none place-items-center rounded-[10px] bg-soft">
                                    <Icon name="clock" className="h-[17px] w-[17px] stroke-brand" />
                                </span>
                                <div>
                                    <b className="block text-[15px] font-semibold">Work that runs without being asked</b>
                                    <p className="mt-[7px] text-[13.6px] leading-relaxed text-muted">
                                        Reports, reconciliations and document generation happen on a schedule, so nobody
                                        spends Monday morning rebuilding last week in a spreadsheet.
                                    </p>
                                </div>
                            </li>
                            <li className="grid min-w-0 grid-cols-[auto_1fr] gap-3.5">
                                <span className="grid h-[34px] w-[34px] flex-none place-items-center rounded-[10px] bg-soft">
                                    <Icon name="shield" className="h-[17px] w-[17px] stroke-brand" />
                                </span>
                                <div>
                                    <b className="block text-[15px] font-semibold">Traceable to a person and a time</b>
                                    <p className="mt-[7px] text-[13.6px] leading-relaxed text-muted">
                                        Every write keeps its previous value and its author. The history cannot be
                                        edited afterwards — including by us.
                                    </p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    <div className="min-w-0 overflow-hidden rounded-2xl border border-line bg-white lg:order-1
                          shadow-[0_24px_50px_-38px_rgba(26,7,38,.45)]">
                        <div className="flex items-center gap-2.5 border-b border-line px-4 py-3.5">
                            <span className="font-mono text-[10px] uppercase tracking-[0.13em] text-muted">
                                Audit trail · today
                            </span>
                            <span className="ml-auto inline-flex items-center gap-1.5 font-mono text-[9.5px]
                               uppercase tracking-wider text-ok">
                                <i className="h-1.5 w-1.5 rounded-full bg-ok" />Recording
                            </span>
                        </div>
                        <div className="p-4">
                            {audit.map(([time, action, subject, change, who]) => (
                                <div key={time}
                                    className="grid min-w-0 grid-cols-[auto_1fr_auto] items-start gap-3
                                border-b border-line py-3 last:border-b-0">
                                    <span className="pt-0.5 font-mono text-[10.5px] tabular-nums text-muted">{time}</span>
                                    <div className="min-w-0">
                                        <b className="block text-[13.2px] font-semibold">{action}</b>
                                        <span className="mt-[3px] block text-[11.8px] text-muted">
                                            {subject} ·{" "}
                                            <code className="rounded bg-soft px-1.5 py-px font-mono text-[11px] text-brand">
                                                {change}
                                            </code>
                                        </span>
                                    </div>
                                    <span className="whitespace-nowrap pt-[3px] font-mono text-[10px] text-muted">{who}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}