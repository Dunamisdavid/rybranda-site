const stack = ["TypeScript", "Next.js", "Node.js", "PostgreSQL", "WhatsApp Business API",
               "ASP.NET Core", "Redis", "Vercel", "Docker", "SQL Server"];

export default function BuiltWith() {
  return (
    <section className="overflow-hidden border-y border-line">
      <div className="mx-auto flex max-w-6xl items-center gap-6 px-5 py-5 lg:px-8">
        <span className="flex-none font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
          Built with
        </span>
        {/* duplicated list + translateX(-50%) keyframe gives a seamless loop */}
        <div className="marq min-w-0 flex-1 overflow-hidden">
          <ul className="flex w-max gap-9 [animation:slide_30s_linear_infinite] hover:[animation-play-state:paused]">
            {[...stack, ...stack].map((s, i) => (
              <li key={i} className="flex items-center gap-2.5 whitespace-nowrap text-[15.5px]
                                     font-semibold tracking-[-0.018em] text-muted
                                     after:block after:h-[5px] after:w-[5px] after:rotate-45 after:bg-gold">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}