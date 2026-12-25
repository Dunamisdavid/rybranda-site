import Link from "next/link";

export default function CtaBand() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-16 lg:px-8 lg:pb-[88px] lg:pt-[88px]">
        <div className="relative overflow-hidden rounded-[22px] bg-deep px-6 py-16 text-center text-white lg:py-[86px]">
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(60deg,rgba(255,255,255,.055)_0_1px,transparent_1px_62px),repeating-linear-gradient(-60deg,rgba(255,255,255,.055)_0_1px,transparent_1px_62px)]"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(42%_56%_at_50%_-10%,rgba(160,60,210,.5),transparent_70%),radial-gradient(34%_44%_at_86%_108%,rgba(255,188,0,.2),transparent_72%)]"
          />

          <h2 className="relative mx-auto max-w-[17ch] text-[clamp(28px,4.6vw,50px)] leading-[1.12]">
            Turn manual work into <span className="text-[#D6A4F2]">working software</span>.
          </h2>
          <p className="relative mx-auto mt-4 max-w-[44ch] text-[15.5px] leading-relaxed text-white/65">
            Tell us what is slowing the business down. If software is not the answer, we will say so.
          </p>
          <Link
            href="#contact"
            className="relative mt-7 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 font-semibold text-deep transition hover:brightness-[1.07]"
          >
            Tell us your problem
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 stroke-current" fill="none" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h13M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}