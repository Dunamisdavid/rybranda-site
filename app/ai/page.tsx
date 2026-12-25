import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "AI & automation — Rybranda",
  description:
    "Narrow, measurable automation applied to your own data, with a human in the loop. What we automate, how we decide, and what we tell clients not to build.",
};

const tasks = [
  {
    t: "Customer enquiries",
    d: "The same forty questions about price, stock, delivery and returns, answered from your own records rather than a generic model's guesswork.",
  },
  {
    t: "Document generation",
    d: "Records in a spreadsheet or database turned into finished, correctly formatted documents in bulk, with the layout fixed and the data checked.",
  },
  {
    t: "Reconciliation and checks",
    d: "Two sets of numbers compared on a schedule, with the exceptions surfaced to a person instead of a clean report nobody reads.",
  },
  {
    t: "Triage and routing",
    d: "Incoming messages sorted, summarised and sent to the right person with the context already attached.",
  },
];

const test = [
  { n: "01", t: "How often does it happen?", d: "Under a few times a day, a person is cheaper than a system. Be honest about the real volume, not the busy-week volume." },
  { n: "02", t: "Can the rule be written down?", d: "If two experienced staff would decide differently, automation will encode whichever one trained it. That needs a person, not a model." },
  { n: "03", t: "What does a wrong answer cost?", d: "A wrong delivery date is a phone call. A wrong premium calculation is a regulator. The cost decides how much human review stays in." },
];

export default function AiPage() {
  return (
    <>
      <PageHero
        eyebrow="AI & automation"
        title={<>Where AI actually <span className="text-bright">pays</span></>}
        lede="Most AI sold to Nigerian businesses is a subscription and a login. You still have to pick a model, manage the keys, wire it to your data and notice when it is wrong. We do that part — you get a working system and one monthly invoice, with the usage cap agreed in advance."
      />

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-[88px]">
          <SectionHead
            eyebrow="What we automate"
            title="The work that repeats"
            support="Not strategy. Not judgement. The volume underneath them."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {tasks.map((x) => (
              <article key={x.t} className="rounded-[18px] border border-line p-7 transition hover:border-brand">
                <h3 className="text-[17px]">{x.t}</h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-muted">{x.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-[88px]">
          <SectionHead
            eyebrow="How we decide"
            title="Three questions before anything gets built"
            support="We run these with you in the first conversation. They are free, and they often end in us telling you not to build."
          />
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {test.map((x) => (
              <article key={x.n} className="rounded-[18px] border border-line p-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold-ink">{x.n}</p>
                <h3 className="mt-3 text-[17px] leading-snug">{x.t}</h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-muted">{x.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-deep text-white">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(40%_58%_at_14%_-10%,rgba(160,60,210,.42),transparent_70%)]"
        />
        <div className="relative mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-[88px]">
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-gold">What we will not do</p>
          <h2 className="mt-4 max-w-[20ch] text-[clamp(26px,4vw,42px)] leading-[1.14]">
            The limits are part of the product
          </h2>
          <div className="mt-9 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <h3 className="text-[16px] text-gold">No invented answers</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-white/65">
                When the system is not confident, it says so and hands the question to a named person. It does not fill the
                gap with something plausible.
              </p>
            </div>
            <div>
              <h3 className="text-[16px] text-gold">No automated final decisions</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-white/65">
                Anything that commits money, affects a customer&rsquo;s standing or touches a regulator keeps a human
                approval step, whatever the accuracy figures look like.
              </p>
            </div>
            <div>
              <h3 className="text-[16px] text-gold">No training on your data elsewhere</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-white/65">
                Your records stay yours. We will put in writing where data is processed and what is retained before anything
                is connected.
              </p>
            </div>
          </div>
          <Link
            href="/contact"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 font-semibold text-deep transition hover:brightness-[1.07]"
          >
            Run the three questions with us
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 stroke-current" fill="none" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h13M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}