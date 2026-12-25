import SectionHead from "./SectionHead";

const tiers = [
  {
    name: "Care",
    for: "Websites and web platforms",
    items: [
      "Hosting, domain and SSL in your name",
      "Backups and security updates",
      "Uptime monitoring",
      "Content and copy changes",
    ],
  },
  {
    name: "Operate",
    for: "Business systems",
    items: [
      "Everything in Care",
      "System monitoring and fault response",
      "Bug fixes at no extra charge",
      "An agreed block of improvements each month",
    ],
    feature: true,
  },
  {
    name: "Managed AI",
    for: "Assistants and automation",
    items: [
      "Everything in Operate",
      "Model costs covered to an agreed monthly cap",
      "Prompt, data and policy updates as the business changes",
      "Escalation routing and a monthly usage report",
    ],
  },
];

export default function Managed() {
  return (
    <section id="managed" className="border-t border-line bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-[88px]">
        <SectionHead
          eyebrow="Managed services"
          title="You never touch a model, a key or a bill"
          support="Software that nobody maintains stops being an asset. Every system we build can stay on a monthly service — one invoice, one number to call."
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {tiers.map((t) => (
            <article
              key={t.name}
              className={`flex flex-col rounded-[18px] p-7 ${
                t.feature ? "bg-deep text-white" : "border border-line"
              }`}
            >
              <h3 className={`text-[21px] ${t.feature ? "text-gold" : ""}`}>{t.name}</h3>
              <p
                className={`mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.15em] ${
                  t.feature ? "text-white/50" : "text-muted"
                }`}
              >
                {t.for}
              </p>

              <ul className="mt-6 grid gap-3">
                {t.items.map((i) => (
                  <li key={i} className="flex gap-2.5 text-[13.5px] leading-relaxed">
                    <svg
                      viewBox="0 0 24 24"
                      className={`mt-[3px] h-3.5 w-3.5 flex-none ${t.feature ? "stroke-gold" : "stroke-brand"}`}
                      fill="none"
                      strokeWidth={2.2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m5 12.5 4.5 4.5L19 7" />
                    </svg>
                    <span className={t.feature ? "text-white/75" : "text-muted"}>{i}</span>
                  </li>
                ))}
              </ul>

              <p
                className={`mt-auto border-t pt-4 text-[12.5px] leading-snug ${
                  t.feature ? "border-white/15 text-white/50" : "border-line text-muted"
                }`}
              >
                Monthly, agreed before we start. Cancel with 30 days&rsquo; notice.
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}