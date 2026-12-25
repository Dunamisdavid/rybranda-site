export default function PageHero({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lede?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-white">
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(38%_72%_at_12%_0%,rgba(124,45,158,.09),transparent_68%)]"
      />
      <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-14 lg:px-8 lg:pb-16 lg:pt-20">
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-bright">{eyebrow}</p>
        <h1 className="mt-4 max-w-[18ch] text-[clamp(30px,5.2vw,56px)] leading-[1.08]">{title}</h1>
        {lede && <p className="mt-5 max-w-[56ch] text-[16.5px] leading-relaxed text-muted">{lede}</p>}
      </div>
    </section>
  );
}