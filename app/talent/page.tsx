import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Talent & innovation — Rybranda",
  description:
    "Rybranda works with MAT Afrika to develop young people who use AI and modern technology to build practical solutions. They learn by building real systems.",
};

const steps = [
  {
    n: "01",
    t: "Learn the fundamentals",
    d: "Logic, data, APIs, security and how software is actually maintained. AI writes faster, but only someone who understands the system can tell when it is wrong.",
  },
  {
    n: "02",
    t: "Build against real problems",
    d: "Not exercises. Scoped work drawn from problems businesses have described to us, with the same definition of done we hold client work to.",
  },
  {
    n: "03",
    t: "Ship under review",
    d: "Every build is reviewed by someone who has shipped before. That review is the training — it is where the difference between working and reliable gets taught.",
  },
  {
    n: "04",
    t: "Earn from the work",
    d: "Builders who can deliver to standard are paid for work on Rybranda projects. Some go on to clients of their own, or build products.",
  },
];

export default function TalentPage() {
  return (
    <>
      <PageHero
        eyebrow="Talent & innovation"
        title={<>Building the next generation of technology <span className="text-bright">builders</span></>}
        lede="Good systems need people who can build them, and there are far more young Nigerians capable of that than there are routes into it. This is ours — run with MAT Afrika, who develop the people, while Rybranda provides the work they learn on."
      />

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-[88px]">
          <div className="grid items-stretch gap-4 lg:grid-cols-[1.15fr_0.85fr]">
            <article className="rounded-[18px] border border-line p-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-bright">The partnership</p>
              <p className="mt-4 text-[15.5px] leading-relaxed text-muted">
                Through our collaboration with{" "}
                <a
                  href="https://matafrika.com"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-brand underline decoration-gold decoration-2 underline-offset-4"
                >
                  MAT Afrika
                </a>
                , we support the development of young people who use AI and modern technology to build practical
                solutions to real problems.
              </p>
              <p className="mt-4 text-[15.5px] leading-relaxed text-muted">
                We keep the two roles separate on purpose. MAT Afrika is an education movement with its own mandate that
                reaches well beyond software — entrepreneurship, leadership, personal development. Rybranda is a
                technology company. Nobody should mistake one for the other, and no one graduating is obliged to work
                here.
              </p>
              <a
                href="https://matafrika.com"
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 font-semibold transition hover:border-brand"
              >
                Visit MAT Afrika
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 stroke-current" fill="none" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </a>
            </article>

            <article className="flex flex-col justify-center gap-5 rounded-[18px] bg-deep p-8 text-white">
              <div>
                <p className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-gold">MAT Afrika</p>
                <p className="mt-2 text-[17px] leading-snug">Develops the people.</p>
              </div>
              <div className="h-px bg-white/15" />
              <div>
                <p className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-gold">Rybranda</p>
                <p className="mt-2 text-[17px] leading-snug">Builds the technology, and provides the work.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-[88px]">
          <SectionHead
            eyebrow="How it works"
            title="They learn by building"
            support="A certificate proves attendance. A working system proves capability."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {steps.map((s) => (
              <article key={s.n} className="rounded-[18px] border border-line p-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold-ink">{s.n}</p>
                <h3 className="mt-3 text-[17px]">{s.t}</h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-muted">{s.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-deep text-white">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(40%_58%_at_16%_-10%,rgba(160,60,210,.42),transparent_70%)]"
        />
        <div className="relative mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-[88px]">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold">Why this matters to clients</p>
          <h2 className="mt-4 max-w-[20ch] text-[clamp(26px,4vw,42px)] leading-[1.14]">
            Capacity that grows with your work
          </h2>
          <div className="mt-9 grid gap-7 sm:grid-cols-3">
            <div>
              <h3 className="text-[16px] text-gold">Work gets done, not queued</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-white/65">
                A pipeline of capable builders means your second and third project do not wait behind someone
                else&rsquo;s first.
              </p>
            </div>
            <div>
              <h3 className="text-[16px] text-gold">The standard does not move</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-white/65">
                Everything ships through the same review and the same definition of done, whoever wrote it.
              </p>
            </div>
            <div>
              <h3 className="text-[16px] text-gold">Your project trains someone</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-white/65">
                The work you pay for creates a job and a skill that stays in the country. That is not charity — it is
                how the capacity gets built.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-[88px]">
          <div className="mx-auto max-w-[760px] rounded-[18px] border border-dashed border-line p-9 text-center">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-gold-ink">Where this is now</p>
            <h2 className="mt-3 text-[clamp(22px,3vw,30px)] leading-snug">The first intake is being planned</h2>
            <p className="mx-auto mt-3.5 max-w-[56ch] text-[14.5px] leading-relaxed text-muted">
              Applications are not open yet. We would rather start with a small group on real client work than announce
              a programme we cannot staff properly. If you want to hear when it opens, or you are an organisation
              interested in sponsoring places, write to us.
            </p>
            <a
              href="mailto:hello@rybranda.com?subject=Talent%20%26%20innovation"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 font-semibold text-white transition hover:bg-bright"
            >
              Register your interest
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 stroke-current" fill="none" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h13M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}