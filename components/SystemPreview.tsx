"use client";
import { useState } from "react";
import Icon from "./Icon";

type Pane = "stock" | "messages" | "queue";

const rows = [
    { sku: "SKU-1041", code: "RC", colour: "#4B006E", item: "Rice 50kg", in: 120, out: 94, bal: 26, low: true },
    { sku: "SKU-2210", code: "GO", colour: "#7C2D9E", item: "Groundnut oil 25L", in: 60, out: 22, bal: 38, low: false },
    { sku: "SKU-3307", code: "TP", colour: "#B4600A", item: "Tomato paste ctn", in: 200, out: 181, bal: 19, low: true },
    { sku: "SKU-1188", code: "SG", colour: "#1A7F4B", item: "Sugar 50kg", in: 80, out: 31, bal: 49, low: false },
];

const entries = [
    { code: "IN", label: "Goods received — 40 ctn", meta: "16:41 · Chidi · Groundnut oil 25L" },
    { code: "OUT", label: "Sale — 12 bags", meta: "17:08 · Ngozi · Rice 50kg" },
    { code: "ADJ", label: "Damage adjustment — 2 ctn", meta: "17:55 · Chidi · Tomato paste" },
];

const nav: [Pane, string, string][] = [
    ["stock", "Stock", "box"],
    ["messages", "Messages", "chat"],
    ["queue", "Sync queue", "sync"],
];

function Spark({ points, stroke }: { points: string; stroke: string }) {
    return (
        <svg viewBox="0 0 60 22" aria-hidden className="absolute bottom-3 right-3 h-5 w-[54px] opacity-85">
            <polyline points={points} fill="none" stroke={stroke} strokeWidth={2}
                strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export default function SystemPreview() {
    const [pane, setPane] = useState<Pane>("stock");
    const [online, setOnline] = useState(true);

    const good = online ? "text-ok" : "text-warn";

    return (
        <div className="overflow-hidden rounded-[15px] border border-line bg-white
                    shadow-[0_36px_74px_-42px_rgba(26,7,38,.55),0_2px_6px_rgba(26,7,38,.05)]">
            {/* window bar */}
            <div className="flex items-center gap-3 border-b border-line bg-[#FBFAFD] px-3.5 py-2.5">
                <span className="flex flex-none gap-1.5">
                    {[0, 1, 2].map((i) => <i key={i} className="block h-[9px] w-[9px] rounded-full bg-[#E3DDE9]" />)}
                </span>
                <span className="truncate text-[12.5px] font-semibold">
                    Maradona Stores <em className="not-italic font-normal text-muted">— Operations</em>
                </span>
                <button
                    onClick={() => setOnline(!online)}
                    aria-pressed={!online}
                    className="ml-auto inline-flex flex-none items-center gap-2 rounded-full border border-line
                     bg-white px-2.5 py-1.5 font-mono text-[10.5px]"
                >
                    <span className={`h-[7px] w-[7px] rounded-full ${online ? "bg-ok" : "bg-warn"}`} />
                    Network: {online ? "online" : "offline"}
                </button>
            </div>

            <div className="grid min-h-[438px] md:grid-cols-[184px_minmax(0,1fr)]">
                {/* sidebar */}
                <nav role="tablist" aria-label="System preview"
                    className="flex gap-1 overflow-x-auto border-b border-line bg-[#FCFBFD] px-2.5 py-2.5
                        md:flex-col md:gap-0.5 md:overflow-visible md:border-b-0 md:border-r md:p-3">
                    <p className="hidden px-2.5 pb-1.5 pt-3 font-mono text-[8.5px] uppercase
                        tracking-[0.16em] text-muted md:block">Operations</p>

                    {nav.map(([key, label, icon]) => (
                        <button key={key} role="tab" aria-selected={pane === key} onClick={() => setPane(key)}
                            className={`flex flex-none items-center gap-2.5 whitespace-nowrap rounded-[9px] px-2.5 py-2.5
                          text-left text-[12.8px] md:w-full ${pane === key
                                    ? "bg-soft font-semibold text-brand"
                                    : "font-medium text-muted hover:bg-[#F6F3F9] hover:text-ink"}`}
                        >
                            <Icon name={icon} className={`h-4 w-4 flex-none ${pane === key ? "stroke-brand" : "stroke-current"}`} />
                            {label}
                            {/* 16px stroke icon for each */}
                            {label}
                            {key === "queue" && (
                                <span className={`ml-auto flex-none rounded-full px-1.5 py-0.5 font-mono text-[9px]
                                  text-white ${online ? "bg-brand" : "bg-warn"}`}>
                                    {online ? 0 : 3}
                                </span>
                            )}
                        </button>
                    ))}

                    {/* greyed-out second group + signed-in user, desktop only */}
                    <div className="mt-auto hidden min-w-0 items-center gap-2.5 border-t border-line px-2.5 pb-1 pt-3 md:flex">
                        <span className="grid h-[27px] w-[27px] flex-none place-items-center rounded-full
                             bg-brand text-[10.5px] font-semibold text-white">CO</span>
                        <span className="min-w-0">
                            <b className="block truncate text-[11.5px] font-semibold">Chidi Okafor</b>
                            <span className="block text-[10px] text-muted">Store manager</span>
                        </span>
                    </div>
                </nav>

                {/* main */}
                <div className="min-w-0 p-4 md:px-[18px] md:pb-[18px] md:pt-[17px]">
                    {pane === "stock" && (
                        <>
                            <div className="mb-4 flex flex-wrap items-center gap-2.5">
                                <div>
                                    <h4 className="text-base tracking-tight">Stock overview</h4>
                                    <span className={`mt-[3px] block font-mono text-[9.5px] ${online ? "text-muted" : "text-warn"}`}>
                                        {online
                                            ? "Synced 2 minutes ago · all records up to date"
                                            : "Offline · 3 entries saved on device, queued to sync"}
                                    </span>
                                </div>
                                <div className="ml-auto flex flex-none gap-[7px]">
                                    <span className="rounded-lg border border-line px-2.5 py-1.5 text-[11.5px] text-muted">Today</span>
                                    <span className="rounded-lg border border-line px-2.5 py-1.5 text-[11.5px] text-muted">Export</span>
                                </div>
                            </div>

                            <div className="grid gap-[11px] sm:grid-cols-3">
                                <div className="relative overflow-hidden rounded-xl border border-line p-3.5">
                                    <span className="text-[10.5px] font-medium text-muted">Stock value</span>
                                    <p className="mt-2.5 text-[22px] font-semibold tabular-nums tracking-[-0.042em]">
                                        {online ? "₦4.82m" : "₦4.79m"}
                                    </p>
                                    <p className="mt-1.5 flex items-center gap-2">
                                        <span className="rounded-full bg-ok/12 px-1.5 py-0.5 font-mono text-[9px] text-ok">+4.1%</span>
                                        <span className="font-mono text-[9px] text-muted">vs last week</span>
                                    </p>
                                    <Spark points="0,17 10,15 20,16 30,11 40,12 50,6 60,4" stroke="#1A7F4B" />
                                </div>
                                {/* Lines low and Sold today follow the same shape */}
                            </div>

                            <table className="mt-4 w-full border-collapse text-[12.8px]">
                                <thead>
                                    <tr className="border-b border-line [&>th]:pb-2 [&>th]:pr-2.5 [&>th]:font-mono
                                 [&>th]:text-[9px] [&>th]:font-medium [&>th]:uppercase
                                 [&>th]:tracking-[0.11em] [&>th]:text-muted">
                                        <th className="text-left">Item</th>
                                        <th className="text-right">In</th>
                                        <th className="text-right">Out</th>
                                        <th className="text-right">Balance</th>
                                        <th className="pr-0 text-right">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {rows.map((r) => (
                                        <tr key={r.sku} className="hover:bg-[#FCFBFD] [&>td]:border-b [&>td]:border-line
                                               [&>td]:py-2.5 [&>td]:pr-2.5 [&>td]:tabular-nums">
                                            <td>
                                                <span className="flex min-w-0 items-center gap-2.5">
                                                    <span style={{ background: r.colour }}
                                                        className="grid h-[27px] w-[27px] flex-none place-items-center rounded-[7px]
                                           text-[9.5px] font-bold text-white">{r.code}</span>
                                                    <span className="min-w-0">
                                                        <b className="block truncate font-semibold">{r.item}</b>
                                                        <em className="mt-0.5 block font-mono text-[9px] not-italic text-muted">{r.sku}</em>
                                                    </span>
                                                </span>
                                            </td>
                                            <td className="text-right">{r.in}</td>
                                            <td className="text-right">{r.out}</td>
                                            <td className="text-right">{r.bal}</td>
                                            <td className="pr-0 text-right">
                                                <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1
                                          text-[10.5px] font-medium ${r.low ? "bg-warn/13 text-warn" : "bg-ok/11 text-ok"}`}>
                                                    <i className="h-[5px] w-[5px] flex-none rounded-full bg-current" />
                                                    {r.low ? "Low" : "In stock"}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </>
                    )}

                    {pane === "messages" && (
                        <div className="mx-auto max-w-[368px] overflow-hidden rounded-[14px] border border-line">
                            <div className="flex min-w-0 items-center gap-2.5 bg-brand px-3.5 py-2.5 text-white">
                                <span className="grid h-[27px] w-[27px] flex-none place-items-center rounded-full
                                 bg-white/20 text-[10.5px] font-semibold">OG</span>
                                <span className="min-w-0">
                                    <b className="block text-[12.8px] font-semibold">Operations group</b>
                                    <span className="mt-px block text-[9.5px] opacity-80">Chidi, Ngozi, Emeka, you</span>
                                </span>
                            </div>

                            <div className="grid gap-2 bg-[#F7F4FA] px-3 py-3.5">
                                <p className="max-w-[86%] rounded-[13px] rounded-bl-[4px] bg-white px-3 py-2.5
                              text-[12.6px] leading-snug shadow-sm">
                                    Send today&rsquo;s closing stock
                                    <span className="mt-1.5 block font-mono text-[8.5px] text-muted">18:02</span>
                                </p>
                                <p className="ml-auto max-w-[86%] rounded-[13px] rounded-br-[4px] bg-[#E7FBD9]
                              px-3 py-2.5 text-[12.6px] leading-snug shadow-sm">
                                    <strong>Close of day — 5 Nov</strong><br />
                                    Sold: 118 units · ₦1.94m<br />
                                    Low stock: Rice 50kg (26), Tomato paste (19)<br />
                                    Variance: 0
                                    <span className="mt-1.5 flex items-center justify-end gap-1 font-mono
                                   text-[8.5px] text-[#6E7A6A]">18:02 ✓✓</span>
                                </p>
                            </div>

                            <div className="flex items-center gap-2.5 border-t border-line bg-white px-3.5 py-2.5">
                                <span className="min-w-0 flex-1 rounded-full border border-line px-3.5 py-2
                                 text-[11.5px] text-muted">Type a message</span>
                                <span className="grid h-[30px] w-[30px] flex-none place-items-center rounded-full bg-brand">
                                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 stroke-white" fill="none" strokeWidth={2.2}>
                                        <path d="m4 12 16-8-5 16-3-6z" strokeLinejoin="round" />
                                    </svg>
                                </span>
                            </div>
                        </div>
                    )}

                    {pane === "queue" && (
                        <>
                            <div className="mb-4">
                                <h4 className="text-base tracking-tight">Sync queue</h4>
                                <span className="mt-[3px] block font-mono text-[9.5px] text-muted">
                                    Entries written on this device
                                </span>
                            </div>

                            <p className={`mb-3.5 flex items-center gap-2.5 rounded-[10px] px-3 py-2.5 text-[11.5px] ${online ? "bg-ok/9 text-ok" : "bg-warn/11 text-warn"}`}>
                                {online
                                    ? "All entries are on the server. Nothing pending."
                                    : "3 entries held on this device. They will send themselves when the network returns."}
                            </p>

                            <div className="grid gap-2.5">
                                {entries.map((e) => (
                                    <div key={e.code}
                                        className="flex min-w-0 items-center gap-3 rounded-[11px] border border-line px-3 py-3">
                                        <span className="grid h-[30px] w-[30px] flex-none place-items-center rounded-lg
                                     bg-soft font-mono text-[9.5px] text-brand">{e.code}</span>
                                        <div className="min-w-0 flex-1">
                                            <b className="block text-[12.8px] font-semibold">{e.label}</b>
                                            <span className="mt-[3px] block font-mono text-[9.5px] text-muted">{e.meta}</span>
                                        </div>
                                        <span className={`inline-flex flex-none items-center gap-1.5 rounded-full px-2.5 py-1
                                      font-mono text-[9.5px] ${online ? "bg-ok/11 text-ok" : "bg-warn/13 text-warn"}`}>
                                            <i className="h-[5px] w-[5px] flex-none rounded-full bg-current" />
                                            {online ? "synced" : "queued"}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}