import Image from "next/image";
import Link from "next/link";

const YEAR = 2026;

const groups: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "What we do",
    links: [
      { href: "/services", label: "Services" },
      { href: "/ai", label: "AI & automation" },
      { href: "/services#how-we-build", label: "How we build" },
      { href: "/services#engagement", label: "Engagement models" },
    ],
  },
  {
    title: "Evidence",
    links: [
      { href: "/work", label: "Client systems" },
      { href: "/products", label: "Our products" },
      { href: "/#industries", label: "Industries" },
      { href: "/services#faq", label: "FAQs" },
    ],
  },
    {
    title: "Company",
    links: [
      { href: "/about", label: "About Rybranda" },
      { href: "/talent", label: "Talent & innovation" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-deep text-white">
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Link href="/" className="inline-flex">
              <Image src="/rybranda-logo-light.png" alt="Rybranda" width={1467} height={437} className="h-8 w-auto" />
            </Link>
            <p className="mt-4 max-w-[34ch] text-sm leading-relaxed text-white/60">
              A technology company building systems for businesses — and products of our own. Abuja, Nigeria.
            </p>
            <a
              href="mailto:hello@rybranda.com"
              className="mt-4 inline-block text-sm font-semibold text-gold hover:underline"
            >
              hello@rybranda.com
            </a>
          </div>

          {groups.map((g) => (
            <div key={g.title}>
              <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/40">{g.title}</p>
              <ul className="mt-4 grid gap-2.5">
                {g.links.map((l) => (
                  <li key={l.href + l.label}>
                    <Link href={l.href} className="text-[13.5px] text-white/70 transition hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/12 pt-6 text-[12.5px] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {YEAR} Rybranda. All rights reserved.</p>
          <p>Built in Abuja.</p>
        </div>
      </div>
    </footer>
  );
}