"use client";
import { useState } from "react";

const needs = [
  "Website or web application",
  "Operations or stock system",
  "WhatsApp automation",
  "AI assistant",
  "Business automation",
  "Not sure yet — let's talk",
];

const field =
  "w-full rounded-xl border border-white/[.18] bg-white/[.07] px-3.5 py-3 text-sm text-white " +
  "placeholder:text-white/40 focus:border-transparent focus:outline-2 focus:outline-gold";
const label = "font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/60";

type State = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [state, setState] = useState<State>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    try {
      const res = await fetch("/api/brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      setState("sent");
    } catch {
      setState("error");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate
          className="relative grid gap-3.5 overflow-hidden rounded-[20px] bg-deep p-7">
      <svg aria-hidden viewBox="0 0 100 100"
           className="absolute -right-[70px] -top-[70px] h-[232px] w-[232px] opacity-20">
        <circle cx="50" cy="50" r="40" fill="none" stroke="#FFBC00" strokeWidth={7}
                strokeDasharray="190 760" strokeDashoffset={190} transform="rotate(35 50 50)" />
      </svg>

      <div className="relative grid gap-3.5 sm:grid-cols-2">
        <div className="grid gap-[7px]">
          <label className={label} htmlFor="name">Full name *</label>
          <input id="name" name="name" required placeholder="Your name" className={field} />
        </div>
        <div className="grid gap-[7px]">
          <label className={label} htmlFor="company">Company</label>
          <input id="company" name="company" placeholder="Company name" className={field} />
        </div>
      </div>

      <div className="relative grid gap-3.5 sm:grid-cols-2">
        <div className="grid gap-[7px]">
          <label className={label} htmlFor="email">Email *</label>
          <input id="email" name="email" type="email" required
                 placeholder="you@company.com" className={field} />
        </div>
        <div className="grid gap-[7px]">
          <label className={label} htmlFor="phone">Phone / WhatsApp</label>
          <input id="phone" name="phone" placeholder="+234 ..." className={field} />
        </div>
      </div>

      <div className="relative grid gap-[7px]">
        <label className={label} htmlFor="need">What do you need?</label>
        <select id="need" name="need" className={field}>
          {needs.map((n) => <option key={n} className="text-ink">{n}</option>)}
        </select>
      </div>

      <div className="relative grid gap-[7px]">
        <label className={label} htmlFor="message">The problem, in your words *</label>
        <textarea id="message" name="message" required rows={4}
                  placeholder="What is slowing the business down right now?"
                  className={`${field} min-h-[92px] resize-y`} />
      </div>

      <button type="submit" disabled={state === "sending"}
              className="relative mt-1 w-full rounded-full bg-gold py-3.5 font-semibold text-deep
                         transition hover:brightness-[1.07] disabled:opacity-60">
        {state === "sending" ? "Sending…" : "Send message"}
      </button>

      <p className="relative font-mono text-[9.5px] leading-relaxed text-white/50">
        We reply within one working day. Nothing you share here is passed on.
      </p>

      {state === "sent" && (
        <p className="relative rounded-xl border border-gold bg-gold/15 px-4 py-3 text-sm text-white">
          Thanks — that&rsquo;s with us. We&rsquo;ll come back to you within one working day.
        </p>
      )}
      {state === "error" && (
        <p className="relative rounded-xl border border-warn bg-warn/15 px-4 py-3 text-sm text-white">
          That did not send. Email hello@rybranda.com or WhatsApp +234 907 603 3210 instead.
        </p>
      )}
    </form>
  );
}