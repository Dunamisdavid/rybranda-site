import Link from "next/link";
import SectionHead from "./SectionHead";

const tiles = [
  {
    role: "Platform · Education",
    name: "Naija Lingo",
    body: "A platform for learning Nigerian languages — lessons, audio and practice, built end to end.",
    stack: ["Full-stack", "Audio", "Deployed"],
    gradient: "linear-gradient(150deg,#4B006E,#1A0726 72%)",
    rotate: 35,
  },
  {
    role: "Client · Conversational AI",
    name: "WhatsApp business assistant",
    body: "A live assistant answering enquiries for a fintech audience on WhatsApp.",
    stack: ["WhatsApp API", "Node.js", "Live"],
    gradient: "linear-gradient(150deg,#35004E,#7C2D9E 58%,#220C31)",
    rotate: 145,
  },
  {
    role: "Platform · Retail",
    name: "Wisdom Corner",
    body: "Catalogue, inventory and sourcing, with a scraper keeping thousands of titles current.",
    stack: ["Inventory", "Scraper", "Catalogue"],
    gradient: "linear-gradient(150deg,#1A0726,#4B006E 66%,#7A4F00)",
    rotate: 255,
  },
  {
    role: "Client · Automation",
    name: "Bulk document converter",
    body: "Thousands of CSV rows into formatted Word documents. A day of work becomes one upload.",
    stack: ["Node.js", "DOCX", "Batch"],
    gradient: "linear-gradient(150deg,#13071C,#4B006E 72%)",
    rotate: 75,
  },
];

export default function Work() {
  return (
    <section id="work" className="bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-[88px]">
        <SectionHead
          eyebrow="Case studies"
          title="Systems already running in production"
          support="Client work, platform work and our own products."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {tiles.map((t) => (
            <article
              key={t.name}
              style={{ background: t.gradient }}
              className="relative isolate flex min-h-[246px] flex-col justify-end overflow-hidden rounded-[18px] p-6 text-white"
            >
              <span
                aria-hidden
                className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,.18)_1px,transparent_0)] bg-[length:22px_22px] opacity-[.42]"
              />
              <svg aria-hidden viewBox="0 0 100 100" className="absolute -right-[52px] -top-[52px] -z-10 h-52 w-52 opacity-30">
                <circle
                  cx="50" cy="50" r="40" fill="none" stroke="#FFBC00" strokeWidth={7}
                  strokeDasharray="190 760" strokeDashoffset={190}
                  transform={`rotate(${t.rotate} 50 50)`}
                />
              </svg>

              <span className="mb-auto self-start rounded-full border border-white/[.34] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em]">
                {t.role}
              </span>
              <h3 className="mt-4 text-[clamp(18px,2.1vw,23px)]">{t.name}</h3>
              <p className="mt-2.5 max-w-[46ch] text-[13.4px] leading-relaxed text-white/75">{t.body}</p>
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {t.stack.map((x) => (
                  <span key={x} className="rounded-full border border-white/[.26] px-2.5 py-[3px] font-mono text-[9.5px] uppercase tracking-wide text-white/85">
                    {x}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-[26px] text-center">
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 font-semibold transition hover:border-brand hover:text-brand"
          >
            Ask for the full list — 20+ projects
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 stroke-current" fill="none" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h13M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}