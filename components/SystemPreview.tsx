"use client";
import { useState } from "react";

type Sys = "ops" | "ai" | "web";
type Pane = "stock" | "messages" | "queue";

const rows = [
  { sku: "SKU-1041", code: "RC", colour: "#4B006E", item: "Rice 50kg",         in: 120, out: 94,  bal: 26, low: true  },
  { sku: "SKU-2210", code: "GO", colour: "#7C2D9E", item: "Groundnut oil 25L", in: 60,  out: 22,  bal: 38, low: false },
  { sku: "SKU-3307", code: "TP", colour: "#B4600A", item: "Tomato paste ctn",  in: 200, out: 181, bal: 19, low: true  },
  { sku: "SKU-1188", code: "SG", colour: "#1A7F4B", item: "Sugar 50kg",        in: 80,  out: 31,  bal: 49, low: false },
];

const entries = [
  { code: "IN",  label: "Goods received — 40 ctn",   meta: "16:41 · Chidi · Groundnut oil 25L" },
  { code: "OUT", label: "Sale — 12 bags",            meta: "17:08 · Ngozi · Rice 50kg" },
  { code: "ADJ", label: "Damage adjustment — 2 ctn", meta: "17:55 · Chidi · Tomato paste" },
];

const convos: [string, string, boolean][] = [
  ["Ngozi A. — delivery time", "Resolved", true],
  ["Tunde B. — bulk pricing", "To Amaka", false],
  ["Grace I. — order status", "Resolved", true],
  ["Musa K. — return policy", "Resolved", true],
];

const bars = [41, 55, 48, 68, 62, 81, 94];
const weeks = ["W1", "W2", "W3", "W4", "W5", "W6", "Now"];

const systems: [Sys, string][] = [
  ["ops", "Operations system"],
  ["ai", "Customer assistant"],
  ["web", "Business website"],
];

const card = "relative overflow-hidden rounded-xl border border-line p-3.5";
const kLabel = "text-[10.5px] font-medium text-muted";
const vNum = "mt-2.5 text-[22px] font-semibold tabular-nums tracking-[-0.042em]";
const mono9 = "font-mono text-[9px] uppercase tracking-[0.1em] text-muted";

function Spark({ pts, stroke }: { pts: string; stroke: string }) {
  return (
    <svg viewBox="0 0 60 22" aria-hidden className="absolute bottom-3 right-3 h-5 w-[54px] opacity-85">
      <polyline points={pts} fill="none" stroke={stroke} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-[15px] border border-line bg-white shadow-[0_36px_74px_-42px_rgba(26,7,38,.55),0_2px_6px_rgba(26,7,38,.05)]">
      {children}
    </div>
  );
}

export default function SystemPreview() {
  const [sys, setSys] = useState<Sys>("ops");
  const [pane, setPane] = useState<Pane>("stock");
  const [online, setOnline] = useState(true);

  return (
    <>
      {/* system switcher */}
      <div
        role="tablist"
        aria-label="Kind of system"
        className="mx-auto mb-5 flex w-max max-w-full flex-wrap justify-center gap-[5px] rounded-full border border-line bg-white p-[5px] shadow-[0_8px_22px_-16px_rgba(26,7,38,.45)]"
      >
        {systems.map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={sys === key}
            onClick={() => setSys(key)}
            className={`whitespace-nowrap rounded-full px-[18px] py-2.5 text-[12.8px] font-semibold ${
              sys === key ? "bg-brand text-white" : "text-muted"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* ── operations ── */}
      {sys === "ops" && (
        <Shell>
          <div className="flex items-center gap-3 border-b border-line bg-[#FBFAFD] px-3.5 py-2.5">
            <span className="flex flex-none gap-1.5">
              {[0, 1, 2].map((i) => <i key={i} className="block h-[9px] w-[9px] rounded-full bg-[#E3DDE9]" />)}
            </span>
            <span className="truncate text-[12.5px] font-semibold">
              Maradona Stores <em className="font-normal not-italic text-muted">— Operations</em>
            </span>
            <button
              onClick={() => setOnline(!online)}
              aria-pressed={!online}
              title="Switch the network off"
              className="ml-auto inline-flex flex-none items-center gap-2 rounded-full border border-line bg-white px-2.5 py-1.5 font-mono text-[10.5px] hover:border-brand hover:bg-soft hover:text-brand"
            >
              <span className={`relative h-[13px] w-6 flex-none rounded-full transition-colors ${online ? "bg-ok" : "bg-warn"}`}>
                <span className={`absolute left-0.5 top-0.5 h-[9px] w-[9px] rounded-full bg-white transition-transform ${online ? "" : "translate-x-[11px]"}`} />
              </span>
              Network: {online ? "online" : "offline"}
            </button>
          </div>

          <div className="grid min-h-[438px] md:grid-cols-[184px_minmax(0,1fr)]">
            <nav role="tablist" className="flex gap-1 overflow-x-auto border-b border-line bg-[#FCFBFD] p-2.5 md:flex-col md:gap-0.5 md:border-b-0 md:border-r md:p-3">
              <p className={`hidden px-2.5 pb-1.5 pt-3 md:block ${mono9} tracking-[0.16em]`}>Operations</p>
              {([["stock", "Stock"], ["messages", "Messages"], ["queue", "Sync queue"]] as [Pane, string][]).map(([k, label]) => (
                <button
                  key={k}
                  role="tab"
                  aria-selected={pane === k}
                  onClick={() => setPane(k)}
                  className={`flex flex-none items-center gap-2.5 whitespace-nowrap rounded-[9px] px-2.5 py-2.5 text-left text-[12.8px] md:w-full ${
                    pane === k ? "bg-soft font-semibold text-brand" : "font-medium text-muted hover:bg-[#F6F3F9]"
                  }`}
                >
                  {label}
                  {k === "queue" && !online && (
                    <span className="ml-auto flex-none rounded-full bg-warn px-1.5 py-0.5 font-mono text-[9px] text-white">3</span>
                  )}
                </button>
              ))}
              <div className="mt-auto hidden items-center gap-2.5 border-t border-line px-2.5 pb-1 pt-3 md:flex">
                <span className="grid h-[27px] w-[27px] flex-none place-items-center rounded-full bg-brand text-[10.5px] font-semibold text-white">CO</span>
                <span className="min-w-0">
                  <b className="block truncate text-[11.5px] font-semibold">Chidi Okafor</b>
                  <span className="block text-[10px] text-muted">Store manager</span>
                </span>
              </div>
            </nav>

            <div className="min-w-0 p-4 md:p-[18px]">
              {pane === "stock" && (
                <>
                  <div className="mb-4 flex flex-wrap items-center gap-2.5">
                    <div>
                      <h4 className="text-base tracking-tight">Stock overview</h4>
                      <span className={`mt-[3px] block font-mono text-[9.5px] ${online ? "text-muted" : "text-warn"}`}>
                        {online ? "Synced 2 minutes ago · all records up to date"
                                : "Offline · 3 entries saved on device, queued to sync"}
                      </span>
                    </div>
                    <div className="ml-auto flex flex-none gap-[7px]">
                      <span className="rounded-lg border border-line px-2.5 py-1.5 text-[11.5px] text-muted">Today</span>
                      <span className="rounded-lg border border-line px-2.5 py-1.5 text-[11.5px] text-muted">Export</span>
                    </div>
                  </div>

                  <div className="grid gap-[11px] sm:grid-cols-3">
                    <div className={card}>
                      <span className={kLabel}>Stock value</span>
                      <p className={vNum}>{online ? "₦4.82m" : "₦4.79m"}</p>
                      <p className="mt-1.5 flex items-center gap-2">
                        <span className="rounded-full bg-ok/[.12] px-1.5 py-0.5 font-mono text-[9px] text-ok">+4.1%</span>
                        <span className="font-mono text-[9px] text-muted">vs last week</span>
                      </p>
                      <Spark pts="0,17 10,15 20,16 30,11 40,12 50,6 60,4" stroke="#1A7F4B" />
                    </div>
                    <div className={card}>
                      <span className={kLabel}>Lines low</span>
                      <p className={vNum}>6</p>
                      <p className="mt-1.5 flex items-center gap-2">
                        <span className="rounded-full bg-warn/[.14] px-1.5 py-0.5 font-mono text-[9px] text-warn">+2</span>
                        <span className="font-mono text-[9px] text-muted">needs reorder</span>
                      </p>
                      <Spark pts="0,14 10,15 20,12 30,13 40,9 50,8 60,5" stroke="#B4600A" />
                    </div>
                    <div className={card}>
                      <span className={kLabel}>Sold today</span>
                      <p className={vNum}>{online ? "118" : "115"}</p>
                      <p className="mt-1.5 flex items-center gap-2">
                        <span className="rounded-full bg-ok/[.12] px-1.5 py-0.5 font-mono text-[9px] text-ok">+12%</span>
                        <span className="font-mono text-[9px] text-muted">₦1.94m</span>
                      </p>
                      <Spark pts="0,16 10,13 20,14 30,9 40,10 50,7 60,3" stroke="#4B006E" />
                    </div>
                  </div>

                  <table className="mt-4 w-full border-collapse text-[12.8px]">
                    <thead>
                      <tr className={`border-b border-line [&>th]:pb-2 [&>th]:pr-2.5 [&>th]:font-medium ${mono9.replace("text-[9px]", "[&>th]:text-[9px]")}`}>
                        <th className="text-left font-mono text-[9px] uppercase tracking-[0.11em] text-muted">Item</th>
                        <th className="text-right font-mono text-[9px] uppercase tracking-[0.11em] text-muted">In</th>
                        <th className="text-right font-mono text-[9px] uppercase tracking-[0.11em] text-muted">Out</th>
                        <th className="text-right font-mono text-[9px] uppercase tracking-[0.11em] text-muted">Balance</th>
                        <th className="pr-0 text-right font-mono text-[9px] uppercase tracking-[0.11em] text-muted">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((r) => (
                        <tr key={r.sku} className="hover:bg-[#FCFBFD] [&>td]:border-b [&>td]:border-line [&>td]:py-2.5 [&>td]:pr-2.5 [&>td]:tabular-nums">
                          <td>
                            <span className="flex min-w-0 items-center gap-2.5">
                              <span style={{ background: r.colour }} className="grid h-[27px] w-[27px] flex-none place-items-center rounded-[7px] text-[9.5px] font-bold text-white">{r.code}</span>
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
                            <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] font-medium ${r.low ? "bg-warn/[.13] text-warn" : "bg-ok/[.11] text-ok"}`}>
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

              {pane === "messages" && <OpsChat />}

              {pane === "queue" && (
                <>
                  <div className="mb-4">
                    <h4 className="text-base tracking-tight">Sync queue</h4>
                    <span className="mt-[3px] block font-mono text-[9.5px] text-muted">Entries written on this device</span>
                  </div>
                  <p className={`mb-3.5 rounded-[10px] px-3 py-2.5 text-[11.5px] ${online ? "bg-ok/[.09] text-ok" : "bg-warn/[.11] text-warn"}`}>
                    {online ? "All entries are on the server. Nothing pending."
                            : "3 entries held on this device. They will send themselves when the network returns."}
                  </p>
                  <div className="grid gap-2.5">
                    {entries.map((e) => (
                      <div key={e.code} className="flex min-w-0 items-center gap-3 rounded-[11px] border border-line px-3 py-3">
                        <span className="grid h-[30px] w-[30px] flex-none place-items-center rounded-lg bg-soft font-mono text-[9.5px] text-brand">{e.code}</span>
                        <div className="min-w-0 flex-1">
                          <b className="block text-[12.8px] font-semibold">{e.label}</b>
                          <span className="mt-[3px] block font-mono text-[9.5px] text-muted">{e.meta}</span>
                        </div>
                        <span className={`inline-flex flex-none items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[9.5px] ${online ? "bg-ok/[.11] text-ok" : "bg-warn/[.13] text-warn"}`}>
                          <i className="h-[5px] w-[5px] flex-none rounded-full bg-current" />
                          {online ? "synced" : "queued"}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 text-[12.5px] leading-relaxed text-muted">
                    Entries are written to the device first. Nothing is lost when the network drops.
                  </p>
                </>
              )}
            </div>
          </div>
        </Shell>
      )}

      {/* ── customer assistant ── */}
      {sys === "ai" && (
        <Shell>
          <div className="flex items-center gap-3 border-b border-line bg-[#FBFAFD] px-3.5 py-2.5">
            <span className="flex flex-none gap-1.5">
              {[0, 1, 2].map((i) => <i key={i} className="block h-[9px] w-[9px] rounded-full bg-[#E3DDE9]" />)}
            </span>
            <span className="truncate text-[12.5px] font-semibold">
              Customer assistant <em className="font-normal not-italic text-muted">— support inbox</em>
            </span>
            <span className="ml-auto inline-flex flex-none items-center gap-2 rounded-full border border-line bg-white px-2.5 py-1.5 font-mono text-[10.5px]">
              <span className="h-[7px] w-[7px] rounded-full bg-ok" />Live
            </span>
          </div>

          <div className="min-h-[438px] p-4 md:p-[18px]">
            <div className="mb-4">
              <h4 className="text-base tracking-tight">Today</h4>
              <span className="mt-[3px] block font-mono text-[9.5px] text-muted">Answering on WhatsApp, web chat and email</span>
            </div>

            <div className="grid gap-[11px] sm:grid-cols-3">
              {([
                ["Conversations", "184", "+18%", "vs yesterday", "#4B006E", "0,18 10,14 20,15 30,10 40,11 50,6 60,3"],
                ["Resolved without a person", "71%", "+6pts", "this month", "#1A7F4B", "0,16 10,15 20,12 30,12 40,9 50,7 60,5"],
                ["First reply", "8s", "−41s", "vs manual", "#1A7F4B", "0,5 10,7 20,6 30,11 40,13 50,16 60,18"],
              ] as const).map(([k, v, chip, note, stroke, pts]) => (
                <div key={k} className={card}>
                  <span className={kLabel}>{k}</span>
                  <p className={vNum}>{v}</p>
                  <p className="mt-1.5 flex items-center gap-2">
                    <span className="rounded-full bg-ok/[.12] px-1.5 py-0.5 font-mono text-[9px] text-ok">{chip}</span>
                    <span className="font-mono text-[9px] text-muted">{note}</span>
                  </p>
                  <Spark pts={pts} stroke={stroke} />
                </div>
              ))}
            </div>

            <div className="mt-4 grid items-start gap-3.5 lg:grid-cols-[minmax(0,1fr)_232px]">
              <AiChat />
              <div className="rounded-xl border border-line p-3.5">
                <p className={`${mono9} mb-2 tracking-[0.11em]`}>Recent conversations</p>
                {convos.map(([who, state, ok]) => (
                  <div key={who} className="flex min-w-0 items-center gap-3 border-b border-line py-2 text-[12.5px] last:border-b-0">
                    <b className="min-w-0 flex-1 truncate font-medium">{who}</b>
                    <span className={`flex-none font-mono text-[10.5px] ${ok ? "text-ok" : "text-warn"}`}>{state}</span>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-4 text-[12.5px] leading-relaxed text-muted">
              Trained on your own prices, stock and policies. Anything it is unsure of goes to a named person
              instead of being guessed.
            </p>
          </div>
        </Shell>
      )}

      {/* ── business website ── */}
      {sys === "web" && (
        <Shell>
          <div className="flex items-center gap-[7px] border-b border-line bg-[#FBFAFD] px-3.5 py-2.5">
            {[0, 1, 2].map((i) => <i key={i} className="block h-[9px] w-[9px] flex-none rounded-full bg-[#E3DDE9]" />)}
            <span className="ml-2 flex min-w-0 flex-1 items-center gap-[7px] rounded-full border border-line bg-white px-3 py-[5px] font-mono text-[10px] text-muted">
              <svg viewBox="0 0 24 24" aria-hidden className="h-[11px] w-[11px] flex-none stroke-ok" fill="none" strokeWidth={2.4}>
                <rect x="5" y="10.5" width="14" height="9.5" rx="2" /><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
              </svg>
              yourcompany.com
            </span>
          </div>

          <div className="min-h-[438px] p-4 md:p-[18px]">
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <div>
                <h4 className="text-base tracking-tight">Site performance</h4>
                <span className="mt-[3px] block font-mono text-[9.5px] text-muted">Last 30 days · measured on a 3G connection</span>
              </div>
              <span className="ml-auto rounded-lg border border-line px-2.5 py-1.5 text-[11.5px] text-muted">Export</span>
            </div>

            <div className="grid items-start gap-3.5 lg:grid-cols-[minmax(0,1fr)_206px]">
              <div className="rounded-xl border border-line p-3.5">
                <p className="mb-3 flex items-baseline gap-2.5">
                  <b className="text-xl font-semibold tabular-nums tracking-[-0.04em]">2,480</b>
                  <span className="text-[10.5px] text-muted">visitors this month</span>
                </p>
                <div className="flex h-[104px] items-end gap-[7px] border-b border-line pb-px">
                  {bars.map((h, i) => (
                    <div key={i} className="relative h-full min-w-0 flex-1">
                      <i
                        style={{ height: `${h}%` }}
                        className={`absolute inset-x-0 bottom-0 block rounded-t bg-brand ${i === bars.length - 1 ? "!bg-gold opacity-100" : "opacity-85"}`}
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-[7px] flex gap-[7px]">
                  {weeks.map((w) => (
                    <span key={w} className="flex-1 text-center font-mono text-[8.5px] text-muted">{w}</span>
                  ))}
                </div>
              </div>

              <div className="grid content-start gap-2.5">
                {([["Enquiries", "37", "+9"], ["Load time", "1.2s", "Fast"], ["Mobile visitors", "78%", ""], ["Pages indexed", "24", "All"]] as const).map(
                  ([k, v, note]) => (
                    <div key={k} className="rounded-[11px] border border-line px-3 py-2.5">
                      <p className={mono9}>{k}</p>
                      <p className="mt-1 text-[17px] font-semibold tabular-nums tracking-[-0.03em]">
                        {v}{note && <em className="ml-1.5 text-[10px] font-medium not-italic text-ok">{note}</em>}
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="mt-3.5 rounded-xl border border-line p-3.5">
              <p className={`${mono9} mb-2 tracking-[0.11em]`}>Top pages</p>
              {([["Home", "1,042"], ["Services", "613"], ["Contact — 31 enquiries", "418"], ["About", "287"]] as const).map(([p, n]) => (
                <div key={p} className="flex min-w-0 items-center gap-3 border-b border-line py-2 text-[12.5px] last:border-b-0">
                  <b className="min-w-0 flex-1 truncate font-medium">{p}</b>
                  <span className="flex-none font-mono text-[10.5px] tabular-nums text-muted">{n}</span>
                </div>
              ))}
            </div>

            <p className="mt-4 text-[12.5px] leading-relaxed text-muted">
              Every site we build ships with analytics already wired, so you can see what it is doing for the
              business rather than guessing.
            </p>
          </div>
        </Shell>
      )}
    </>
  );
}

/* ── the two chat panels ── */
const bubble = "max-w-[86%] rounded-[13px] px-3 py-2.5 text-[12.6px] leading-snug shadow-sm";
const them = `${bubble} rounded-bl-[4px] bg-white`;
const us = `${bubble} ml-auto rounded-br-[4px] bg-[#E7FBD9]`;
const stamp = "mt-1.5 block font-mono text-[8.5px] text-muted";

function ChatFrame({ initials, name, sub, children }: { initials: string; name: string; sub: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-[14px] border border-line">
      <div className="flex min-w-0 items-center gap-2.5 bg-brand px-3.5 py-2.5 text-white">
        <span className="grid h-[27px] w-[27px] flex-none place-items-center rounded-full bg-white/20 text-[10.5px] font-semibold">{initials}</span>
        <span className="min-w-0">
          <b className="block text-[12.8px] font-semibold">{name}</b>
          <span className="mt-px block text-[9.5px] opacity-80">{sub}</span>
        </span>
      </div>
      <div className="grid gap-2 bg-[#F7F4FA] px-3 py-3.5">{children}</div>
      <div className="flex items-center gap-2.5 border-t border-line bg-white px-3.5 py-2.5">
        <span className="min-w-0 flex-1 rounded-full border border-line px-3.5 py-2 text-[11.5px] text-muted">Type a message</span>
        <span className="grid h-[30px] w-[30px] flex-none place-items-center rounded-full bg-brand">
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-white" aria-hidden><path d="m4 12 16-8-5 16-3-6z" /></svg>
        </span>
      </div>
    </div>
  );
}

function OpsChat() {
  return (
    <>
      <div className="mb-4">
        <h4 className="text-base tracking-tight">Messages</h4>
        <span className="mt-[3px] block font-mono text-[9.5px] text-muted">Operations group · 4 recipients</span>
      </div>
      <div className="mx-auto max-w-[368px]">
        <ChatFrame initials="OG" name="Operations group" sub="Chidi, Ngozi, Emeka, you">
          <p className={them}>Send today&rsquo;s closing stock<span className={stamp}>18:02</span></p>
          <p className={us}>
            <strong>Close of day — 5 Nov</strong><br />Sold: 118 units · ₦1.94m<br />
            Low stock: Rice 50kg (26), Tomato paste (19)<br />Variance: 0
            <span className={stamp}>18:02 ✓✓</span>
          </p>
          <p className={them}>Reorder rice<span className={stamp}>18:04</span></p>
          <p className={us}>
            Purchase order <strong>PO-0241</strong> raised for Rice 50kg × 100. Reply <strong>APPROVE</strong> to send it to the supplier.
            <span className={stamp}>18:04 ✓✓</span>
          </p>
        </ChatFrame>
      </div>
      <p className="mt-4 text-[12.5px] leading-relaxed text-muted">
        Reports, alerts and approvals on the number your team already uses.
      </p>
    </>
  );
}

function AiChat() {
  return (
    <ChatFrame initials="AO" name="Amara O." sub="WhatsApp · new customer">
      <p className={them}>Good afternoon. Do you deliver to Enugu, and how long does it take?<span className={stamp}>14:06</span></p>
      <p className={us}>
        Yes — Enugu is 2–3 working days, and orders placed before 2pm go out the same day. Would you like me to check a specific item?
        <span className={stamp}>14:06 ✓✓</span>
      </p>
      <p className={them}>Yes, the 5kg pack<span className={stamp}>14:07</span></p>
      <p className={us}>
        In stock. Delivered to Enugu it is <strong>₦18,500</strong> including delivery. Reply <strong>ORDER</strong> to place it, or I can pass you to Amaka on the sales desk.
        <span className={stamp}>14:07 ✓✓</span>
      </p>
    </ChatFrame>
  );
}