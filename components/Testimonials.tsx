import SectionHead from "./SectionHead";

/* REPLACE every entry with a real quote and a named person before launch.
   Set placeholder:false and add logo/avatar paths — the dashed outline,
   the "Replace" badge and the grey boxes disappear on their own. */
type Quote = {
  text: string; name: string; role: string;
  placeholder?: boolean; dark?: boolean; logo?: string; avatar?: string;
};

const quotes: Quote[] = [
  { placeholder: true, logo: undefined,
    text: "Ask your client what the system changed — the hours saved, the errors gone, the report they no longer chase. Two specific sentences beat a paragraph of praise.",
    name: "Client name", role: "Role, Company" },
  { placeholder: true,
    text: "A short one about reliability — what happens now on a day when the network is bad, compared with before.",
    name: "Client name", role: "Role, Company" },
  { placeholder: true, dark: true,
    text: "Use this darker card for your strongest quote — the one from the most recognisable client, or the one that names a number.",
    name: "Client name", role: "Role, Company" },
  { placeholder: true,
    text: "One about working with you rather than the software: responsiveness, clarity of scope, whether the handover happened as promised.",
    name: "Client name", role: "Role, Company" },
  { placeholder: true,
    text: "A quote from a longer relationship — what kept them working with you after the first project ended.",
    name: "Client name", role: "Role, Company" },
  { placeholder: true,
    text: "One from a different sector than the others, so the wall shows range rather than one kind of customer.",
    name: "Client name", role: "Role, Company" },
];

export default function Testimonials() {
  return (
    <section id="clients" className="bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-28">
        <SectionHead
          eyebrow="Testimonial"
          title="Trusted by businesses running on our systems"
          support="Every card below is a placeholder. Replace each one with a real quote and a named person before this page goes live."
        />

        {/* CSS columns give the staggered masonry of the reference */}
        <div className="mt-12 gap-4 [column-count:1] sm:[column-count:2] lg:[column-count:3]">
          {quotes.map((q, i) => (
            <figure
              key={i}
              className={`mb-4 break-inside-avoid rounded-2xl border p-6 ${
                q.dark ? "border-transparent bg-deep text-white" : "border-line bg-white"
              } ${q.placeholder && !q.dark ? "border-dashed" : ""}`}
            >
              {q.logo ? (
                <img src={q.logo} alt="" className="mb-4 h-8 w-auto" />
              ) : i % 3 === 0 ? (
                <div className={`mb-4 grid h-13 place-items-center rounded-[10px] border border-dashed
                                 font-mono text-[9px] uppercase tracking-[0.14em] ${
                  q.dark ? "border-white/25 text-white/50" : "border-line text-muted"}`}>
                  Client logo
                </div>
              ) : null}

              {q.placeholder && !q.dark && (
                <span className="mb-3.5 inline-block rounded-full border border-gold px-2.5 py-[3px]
                                 font-mono text-[8.5px] uppercase tracking-[0.14em] text-gold-ink">
                  Replace
                </span>
              )}

              <blockquote className={`text-sm leading-relaxed ${
                q.dark ? "text-white" : q.placeholder ? "text-muted" : "text-ink"}`}>
                &ldquo;{q.text}&rdquo;
              </blockquote>

              <figcaption className="mt-4 flex min-w-0 items-center gap-3">
                {q.avatar ? (
                  <img src={q.avatar} alt="" className="h-8 w-8 flex-none rounded-full object-cover" />
                ) : (
                  <span className={`grid h-8 w-8 flex-none place-items-center rounded-full border
                                     border-dashed font-mono text-[8.5px] ${
                    q.dark ? "border-white/30 text-white/50" : "border-line text-muted"}`}>
                    Photo
                  </span>
                )}
                <div className="min-w-0">
                  <b className="block text-[13px] font-semibold">{q.name}</b>
                  <span className={`mt-0.5 block text-[11.8px] ${
                    q.dark ? "text-white/60" : "text-muted"}`}>{q.role}</span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
