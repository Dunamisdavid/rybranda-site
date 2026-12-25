import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Our products — Rybranda",
  description:
    "Platforms Rybranda owns and operates — Steward of the Word, PRECEPT, Naija Lingo and UNsilent. Client work funds them; they are where the company is going.",
};

const live = [
  {
    name: "Steward of the Word",
    role: "Study tools",
    url: "https://sow-gamma.vercel.app",
    d: "A Bible study companion built around a daily journey through Scripture, with an AI study assistant and a full audio Bible.",
    notes: ["AI assistant", "Audio Bible", "Full-stack"],
  },
  {
    name: "PRECEPT",
    role: "Formation & learning",
    url: "https://precept-green.vercel.app",
    d: "A daily formation practice — structured classes pairing Scripture, reflection and a practical assignment, with streaks and progress tracking.",
    notes: ["Daily curriculum", "Progress tracking"],
  },
  {
    name: "Naija Lingo",
    role: "Education",
    url: "https://naija-lingo-three.vercel.app",
    d: "Learn Yoruba, Igbo and Hausa through conversation and culture — built to teach the languages and to keep them in use.",
    notes: ["Three languages", "Audio", "Conversation-led"],
  },
  {
    name: "UNsilent",
    role: "Communication",
    url: "https://unsilent.vercel.app",
    d: "Daily spoken and written English practice with an AI coach — graded writing, recorded speaking, live voice tutoring and drills built from your own mistakes.",
    notes: ["Live AI tutor", "Speech feedback", "Adaptive drills"],
  },
];

const building = [
  {
    name: "SyncPlay",
    role: "Desktop & mobile",
    d: "Scheduled audio and video playback, built twice over — a Windows desktop application and a native Android app.",
    notes: ["Electron", "Native Android", "Scheduling"],
  },
  {
    name: "Cooling system designer",
    role: "Engineering",
    d: "An application for designing and managing cooling systems — layout, capacity and the data behind both.",
    notes: ["Desktop", "Data layer"],
  },
];

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our own products"
        title={<>We build for clients, and we build for <span className="text-bright">ourselves</span></>}
        lede="Rybranda is a technology company, not a job shop. Client work pays the bills and shows us which problems recur; the products are what we do with that. Four are live and open to use right now."
      />

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-[88px]">
          <SectionHead eyebrow="Live now" title="Platforms we own and run" />

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {live.map((p) => (
              <article
                key={p.name}
                className="flex flex-col rounded-[18px] border border-line p-7 transition hover:border-brand hover:shadow-[0_18px_34px_-28px_rgba(75,0,110,.5)]"
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-gold-ink">{p.role}</p>
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-ok">Live</p>
                </div>

                <h3 className="mt-3 text-[21px]">{p.name}</h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted">{p.d}</p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.notes.map((n) => (
                    <span
                      key={n}
                      className="rounded-full border border-line px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted"
                    >
                      {n}
                    </span>
                  ))}
                </div>

                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-auto inline-flex items-center gap-2 pt-6 font-semibold text-brand hover:underline"
                >
                  Open {p.name}
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 stroke-current" fill="none" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17 17 7M9 7h8v8" />
                  </svg>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-[88px]">
          <SectionHead
            eyebrow="In development"
            title="Being built now"
            support="Listed because they exist, not because they are finished. They move above when they have users."
          />
          <div className="mt-11 grid gap-4 sm:grid-cols-2">
            {building.map((p) => (
              <article key={p.name} className="rounded-[18px] border border-dashed border-line p-7">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-gold-ink">{p.role}</p>
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-warn">In build</p>
                </div>
                <h3 className="mt-3 text-[21px]">{p.name}</h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted">{p.d}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.notes.map((n) => (
                    <span
                      key={n}
                      className="rounded-full border border-line px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted"
                    >
                      {n}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}