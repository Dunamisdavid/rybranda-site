const stack = [
  "TypeScript",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "WhatsApp Business API",
  "ASP.NET Core",
  "Redis",
  "Vercel",
  "Docker",
  "SQL Server",
];

export default function BuiltWith() {
  return (
    <section className="border-y border-line bg-white">
      <div className="mx-auto flex max-w-6xl items-center gap-6 px-5 py-5 lg:px-8">
        <span className="flex-none font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">Built with</span>

        <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
          <ul className="flex w-max animate-[slide_34s_linear_infinite] items-center gap-8 motion-reduce:animate-none">
            {[...stack, ...stack].map((s, i) => (
              <li key={i} className="flex flex-none items-center gap-8 text-[14.5px] font-medium text-ink/80">
                {s}
                <span className="h-1 w-1 flex-none rounded-full bg-gold" aria-hidden />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}