import ContactForm from "./ContactForm";
import Icon from "./Icon";

const details: [string, string, string][] = [
  ["Email", "hello@rybranda.com", "mail"],
  ["Call / WhatsApp", "+234 907 603 3210", "chat"],
  ["Based in", "Abuja, Nigeria — working nationwide", "pin"],
];

export default function Contact() {
  return (
    <section id="contact" className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-6xl items-start gap-8 px-5 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:py-28">
        <div>
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-bright">
            Contact
          </p>
          <h2 className="mt-3.5 text-[clamp(27px,4vw,42px)] leading-[1.12]">
            Let&rsquo;s <span className="text-bright">talk</span>
          </h2>
          <p className="mt-3.5 max-w-[40ch] text-[15px] leading-relaxed text-muted">
            Send the brief and we will come back within one working day with questions,
            or with a scope if it is already clear.
          </p>

          <div className="mt-6 grid max-w-[370px] gap-2.5">
                        {details.map(([k, v, icon]) => (
              <div key={k} className="flex min-w-0 items-center gap-3 rounded-[14px] border border-line px-4 py-3.5">
                <span className="grid h-[34px] w-[34px] flex-none place-items-center rounded-[10px] bg-soft">
                  <Icon name={icon} className="h-4 w-4 stroke-brand" />
                </span>
               
                <div className="min-w-0">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                    {k}
                  </p>
                  <p className="mt-0.5 break-words text-sm font-semibold">{v}</p>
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