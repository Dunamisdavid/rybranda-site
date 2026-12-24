import ContactForm from "./ContactForm";

const s = { fill: "none", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const details: { k: string; v: string; icon: React.ReactNode }[] = [
  {
    k: "Email",
    v: "hello@rybranda.com",
    icon: <><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m3.5 7 8.5 6 8.5-6" /></>,
  },
  {
    k: "Call / WhatsApp",
    v: "+234 907 603 3210",
    icon: <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.8-.9L3 20.5l1.5-4.6A8.4 8.4 0 1 1 21 11.5Z" />,
  },
  {
    k: "Based in",
    v: "Abuja, Nigeria — working nationwide",
    icon: <><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" /><circle cx="12" cy="10" r="2.6" /></>,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-6xl items-start gap-8 px-5 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:py-[88px]">
        <div>
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-bright">Contact</p>

          <h2 className="mt-3.5 text-[clamp(27px,4vw,42px)] leading-[1.12]">
            Let&rsquo;s <span className="text-bright">talk</span>
          </h2>

          <p className="mt-3.5 max-w-[40ch] text-[15px] leading-relaxed text-muted">
            Send the brief. We come back within one working day.
          </p>

          <div className="mt-6 grid max-w-[370px] gap-2.5">
            {details.map((d) => (
              <div key={d.k} className="flex min-w-0 items-center gap-3 rounded-[14px] border border-line px-4 py-3.5">
                <span className="grid h-[34px] w-[34px] flex-none place-items-center rounded-[10px] bg-soft">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 stroke-brand" {...s}>{d.icon}</svg>
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">{d.k}</p>
                  <p className="mt-0.5 break-words text-sm font-semibold">{d.v}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}