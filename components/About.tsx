import SectionHead from "./SectionHead";
import ArcMark from "./ArcMark";

const principles = [
  {
    title: "Solve the problem, not the brief",
    body: "If what you asked for will not fix what is wrong, we say so before quoting, not after delivering.",
  },
  {
    title: "Build for the conditions",
    body: "Shared devices, weak networks and non-technical staff are the starting assumptions, not the edge cases.",
  },
  {
    title: "Hand over everything",
    body: "Code, data, accounts and documentation are yours. We keep clients by being useful, not by being difficult to leave.",
  },
  {
    title: "Say no when it is right",
    body: "We have recommended spending less, and recommended building nothing. Both cost us work and kept the relationship.",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-soft">
      <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-28">
        <SectionHead
          eyebrow="About"
          title="A technology company built for how business works here"
          support="Who you are dealing with, what we are trying to build, and the rules we hold ourselves to."
        />

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-[54px]">
          <div>
            <p className="text-[15px] leading-[1.78] text-muted">
              Rybranda exists because of a gap we kept running into. Businesses here have
              real operational problems — stock that cannot be counted twice the same way,
              reports that arrive a week late, staff keeping a second set of records in a
              notebook — and the software offered to them is built for conditions that do
              not exist in this market. Reliable power. Reliable bandwidth. One person, one
              device, one login.
            </p>
            <p className="mt-4 text-[15px] leading-[1.78] text-muted">
              So we build the other kind. Systems that assume the network will drop, that
              assume the phone is shared, that assume the person using it was hired to run a
              shop and not to operate software.{" "}
              <strong className="font-semibold text-ink">
                That constraint is not a limitation we work around — it is the design brief.
              </strong>
            </p>
            <p className="mt-4 text-[15px] leading-[1.78] text-muted">
              We work across sectors rather than specialising in one, because the same few
              problems keep reappearing in different clothes. A regulator&rsquo;s filing
              deadline and a warehouse&rsquo;s closing stock are the same problem: getting
              accurate information out of people who are busy, and into a record someone can
              defend later.
            </p>

            <div className="mt-6 grid gap-3">
              <div className="rounded-[14px] border border-line bg-white px-5 py-4">
                <b className="block font-mono text-[9px] font-normal uppercase tracking-[0.16em] text-gold-ink">
                  Vision
                </b>
                <p className="mt-2 text-sm leading-relaxed">
                  That a business in Abuja, Owerri or Kano runs on software as capable as
                  anything used in Lagos or London — and keeps running on the days the
                  network does not.
                </p>
              </div>
              <div className="rounded-[14px] border border-line bg-white px-5 py-4">
                <b className="block font-mono text-[9px] font-normal uppercase tracking-[0.16em] text-gold-ink">
                  Mission
                </b>
                <p className="mt-2 text-sm leading-relaxed">
                  To turn business problems into systems that people actually use, and to
                  hand each one over complete — code, data and accounts — to the business
                  that paid for it.
                </p>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[18px] bg-deep p-7 text-white">
            <ArcMark className="absolute -right-[60px] -top-[66px] h-56 w-56 opacity-20" width={7} />
            <h3 className="relative text-[17px]">What we hold to</h3>
            <ol className="relative mt-5 grid gap-4">
              {principles.map((p, i) => (
                <li key={p.title} className="grid min-w-0 grid-cols-[auto_1fr] gap-3">
                  <span className="pt-[3px] font-mono text-[9.5px] tracking-widest text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <b className="block text-sm font-semibold">{p.title}</b>
                    <p className="mt-1.5 text-[12.8px] leading-relaxed text-white/65">{p.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}