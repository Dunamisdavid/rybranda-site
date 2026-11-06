import SectionHead from "./SectionHead";

const tiles = [
  {
    role: "Platform · Education", name: "Naija Lingo",
    body: "A learning platform for Nigerian languages — structured lessons, audio pronunciation and practice exercises, designed and built end to end.",
    stack: ["Full-stack", "Audio", "Deployed"],
    gradient: "linear-gradient(150deg,#4B006E,#1A0726 72%)", rotate: 35,
  },
  {
    role: "Client · Conversational AI", name: "WhatsApp business assistant",
    body: "A deployed assistant handling enquiries and platform guidance for a fintech audience, on the channel they already use daily.",
    stack: ["WhatsApp API", "Node.js", "Live"],
    gradient: "linear-gradient(150deg,#35004E,#7C2D9E 58%,#220C31)", rotate: 145,
  },
  {
    role: "Platform · Retail", name: "Wisdom Corner",
    body: "A book ecosystem covering catalogue, inventory and sourcing — including a scraper that keeps thousands of titles and prices current without manual entry.",
    stack: ["Inventory", "Scraper", "Catalogue"],
    gradient: "linear-gradient(150deg,#1A0726,#4B006E 66%,#7A4F00)", rotate: 255,
  },
  {
    role: "Client · Automation", name: "Bulk document converter",
    body: "Turns thousands of CSV rows into formatted Word documents with live progress and pause/resume — a day of manual formatting reduced to one upload.",
    stack: ["Node.js", "DOCX", "Batch"],
    gradient: "linear-gradient(150deg,#13071C,#4B006E 72%)", rotate: 75,
  },
];

const more = [
  ["Website · Agro-export",  "KwikPort",         "Front-end for an agro-export platform connecting Nigerian produce to international buyers."],
  ["Website · Fashion",      "Creamic Apparel",  "Brand site for an Abuja fashion label — catalogue, brand story and enquiry flow, built in phases alongside the business."],
  ["Website · Training",     "MAT Afrika",       "Brand identity and site for a training movement — programmes, applications and the story behind them."],
  ["Website · Luxury retail","KAFÉERA",          "Multi-departmental brand site for a luxury house and lifestyle label — each division with its own identity under one roof."],
  ["Platform · Learning",    "PRECEPT",          "A daily formation platform — structured curriculum, reflection and practical assignments delivered on a schedule."],
  ["And more",               "20+ sites delivered", "Company sites, brand sites and portals across fintech, insurance, retail, education and export. Full list on request."],
];

export default function Work() {
  return (
    <section id="work" className="bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-28">
        <SectionHead
          eyebrow="Case studies"
          title="Systems already running in production"
          support="Built and maintained by Rybranda — client engagements, platform work and our own products."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {tiles.map((t) => (
            <article
              key={t.name}
              style={{ background: t.gradient }}
              className="relative isolate flex min-h-[246px] flex-col justify-end overflow-hidden
                         rounded-[18px] p-6 text-white"
            >
              {/* dot grain + oversized brand arc, both behind the content */}
              <span aria-hidden className="absolute inset-0 -z-10 opacity-45
                     bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,.18)_1px,transparent_0)]
                     bg-[length:22px_22px]" />
              <svg aria-hidden viewBox="0 0 100 100"
                   className="absolute -right-[52px] -top-[52px] -z-10 h-52 w-52 opacity-30">
                <circle cx="50" cy="50" r="40" fill="none" stroke="#FFBC00" strokeWidth={7}
                        strokeDasharray="190 760" strokeDashoffset={190}
                        transform={`rotate(${t.rotate} 50 50)`} />
              </svg>

              <span className="mb-auto self-start rounded-full border border-white/35 px-2.5 py-1
                               font-mono text-[9px] uppercase tracking-[0.14em]">{t.role}</span>
              <h3 className="mt-4 text-[clamp(18px,2.1vw,23px)]">{t.name}</h3>
              <p className="mt-2.5 max-w-[46ch] text-[13.4px] leading-relaxed text-white/75">{t.body}</p>
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {t.stack.map((s) => (
                  <span key={s} className="rounded-full border border-white/25 px-2.5 py-[3px]
                                           font-mono text-[9.5px] uppercase tracking-wide text-white/85">{s}</span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {more.map(([role, name, body]) => (
            <article key={name}
                     className="min-w-0 rounded-2xl border border-line p-5 transition-colors hover:border-brand">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-bright">{role}</p>
              <b className="mt-2.5 block text-[15.5px] font-semibold tracking-[-0.018em]">{name}</b>
              <p className="mt-[7px] text-[13px] leading-relaxed text-muted">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}