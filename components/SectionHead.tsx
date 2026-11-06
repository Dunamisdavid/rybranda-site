export default function SectionHead({
  eyebrow, title, support, tone = "light",
}: {
  eyebrow: string; title: string; support?: string; tone?: "light" | "deep";
}) {
  return (
    <div className="flex flex-col items-center gap-3.5 text-center">
      <p className={`font-mono text-[10px] font-medium uppercase tracking-[0.18em] ${
        tone === "deep" ? "text-gold" : "text-bright"}`}>{eyebrow}</p>
      <h2 className={`max-w-[17ch] text-[clamp(28px,4.3vw,45px)] leading-[1.16] ${
        tone === "deep" ? "text-white" : ""}`}>{title}</h2>
      {support && (
        <p className={`max-w-[50ch] text-[15px] leading-relaxed ${
          tone === "deep" ? "text-white/60" : "text-muted"}`}>{support}</p>
      )}
    </div>
  );
}
