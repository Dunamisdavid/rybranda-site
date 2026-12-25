import Link from "next/link";
import SectionHead from "./SectionHead";

const tiles = [
  {
    role: "Client · Ministry group",
    name: "Catalyst Network International",
    url: "https://catalysthealthinitiative.com/",
    d: "Development of three connected sites for one organisation — the main ministry, its health arm running family wellbeing programmes, and its children's network with a global online school.",
    stack: ["WordPress", "Three sites", "Live"],
    credit: "",
    grad: "from-[#4B006E] to-[#2A0540]",
    rot: 145,
  },
  {
    role: "Client · Organisation",
    name: "Davidic Generation Church",
    url: "https://davidicgenerationchurch.com/",
    d: "Full site build and ongoing management — content, structure and maintenance handled end to end.",
    stack: ["WordPress", "Managed", "Live"],
    credit: "",
    grad: "from-[#3A0B57] to-[#210A31]",
    rot: 255,
  },
  {
    role: "Corporate · Technology",
    name: "ttctech.com",
    url: "https://ttctech.com",
    d: "Product lines for BPM and regulatory filing, plus a search-visibility rebuild of the company site.",
    stack: ["Product pages", "SEO", "Live"],
    credit: "Work done at TTC Technologies",
    grad: "from-[#30104A] to-[#1A0726]",
    rot: 75,
  },
  {
    role: "Client · Non-profit",
    name: "LIGHTRISE",
    url: "",
    d: "Digital presence for a children and community development initiative — identity, structure and site.",
    stack: ["Web", "Identity"],
    credit: "",
    grad: "from-[#44115F] to-[#25082F]",
    rot: 200,
  },
];

export default function Work({ limit, bare }: { limit?: number; bare?: boolean }) {
  const shown = limit ? tiles.slice(0, limit) : tiles;

  return (
    <section id="work" className="border-t border-line bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-[88px]">
        {!bare && (
          <SectionHead
            eyebrow="Client systems"
            title="Systems already running in production"
            support="Work delivered for clients and organisations. Most sits inside private operations, so these are the ones we can name."
          />
        )}

        <div className={`grid gap-4 sm:grid-cols-2 ${bare ? "" : "mt-12"}`}>
          {shown.map((t) => {
            const Card = (
              <>
                <svg viewBox="0 0 100 100" aria-hidden className="pointer-events-none absolute -right-8 -top-8 h-44 w-44 opacity-30">
                  <circle
                    cx="50" cy="50" r="40" fill="none" stroke="#FFBC00" strokeWidth="7"
                    strokeDasharray="190 760" strokeDashoffset="190" transform={`rotate(${t.rot} 50 50)`}
                  />
                </svg>
                <p className="relative font-mono text-[9.5px] uppercase tracking-[0.15em] text-gold">{t.role}</p>
                <h3 className="relative mt-3 text-[20px] leading-snug">{t.name}</h3>
                <p className="relative mt-2.5 text-[13.5px] leading-relaxed text-white/65">{t.d}</p>
                {t.credit && (
                  <p className="relative mt-2.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-white/40">
                    {t.credit}
                  </p>
                )}
                <div className="relative mt-auto flex flex-wrap gap-1.5 pt-5">
                  {t.stack.map((s) => (
                    <span key={s} className="rounded-full border border-white/18 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.1em] text-white/70">
                      {s}
                    </span>
                  ))}
                </div>
              </>
            );

            const cls = `relative flex min-h-[270px] flex-col overflow-hidden rounded-[18px] bg-gradient-to-br ${t.grad} p-7 text-white`;

            return t.url ? (
              <a key={t.name} href={t.url} target="_blank" rel="noreferrer" className={`${cls} transition hover:brightness-110`}>
                {Card}
              </a>
            ) : (
              <article key={t.name} className={cls}>
                {Card}
              </article>
            );
          })}

          <article className="flex flex-col gap-5 rounded-[18px] border border-dashed border-line p-7 sm:col-span-2 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <div className="lg:max-w-[62ch]">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-gold-ink">Not listed</p>
              <h3 className="mt-3 text-[19px] leading-snug">20+ more, across five sectors</h3>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-muted">
                Company sites, internal tools and platforms we cannot name publicly. We will walk you through the ones
                closest to your problem, with references.
              </p>
            </div>
            <Link href="/contact" className="inline-flex flex-none items-center gap-2 rounded-full border border-line px-5 py-3 font-semibold text-brand transition hover:border-brand">
              Ask for the full list
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 stroke-current" fill="none" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h13M13 6l6 6-6 6" />
              </svg>
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}