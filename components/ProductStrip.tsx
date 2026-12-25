import Link from "next/link";
import SectionHead from "./SectionHead";

const products = [
  {
    name: "Naija Lingo",
    role: "Education",
    status: "Deployed",
    tone: "ok" as const,
    d: "A platform for learning Nigerian languages — lessons, audio and practice, built end to end.",
  },
  {
    name: "SyncPlay",
    role: "Desktop & mobile",
    status: "In build",
    tone: "warn" as const,
    d: "Scheduled audio and video playback, as a Windows application and a native Android app.",
  },
];

const tones = { ok: "text-ok", warn: "text-warn" };

export default function ProductStrip() {
  return (
    <section className="border-t border-line bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-[88px]">
        <SectionHead
          eyebrow="Our own products"
          title="We build for clients, and we build for ourselves"
          support="Platforms Rybranda owns and runs. Client work pays for them; they are where the company is going."
        />

        <div className="mt-11 grid gap-4 sm:grid-cols-2">
          {products.map((p) => (
            <article key={p.name} className="rounded-[18px] border border-line p-7 transition hover:border-brand">
              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-gold-ink">{p.role}</p>
                <p className={`font-mono text-[9.5px] uppercase tracking-[0.15em] ${tones[p.tone]}`}>{p.status}</p>
              </div>
              <h3 className="mt-3 text-[19px]">{p.name}</h3>
              <p className="mt-2.5 text-[14px] leading-relaxed text-muted">{p.d}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 font-semibold transition hover:border-brand"
          >
            What we are building next
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 stroke-current" fill="none" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h13M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}