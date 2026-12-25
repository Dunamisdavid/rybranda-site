"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const nav = [
  { href: "/services", label: "Services" },
  { href: "/ai", label: "AI" },
  { href: "/work", label: "Work" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center gap-6 px-5 py-3.5 lg:px-8">
        <Link href="/" className="flex flex-none items-center" onClick={() => setOpen(false)}>
          <Image src="/rybranda-logo.png" alt="Rybranda" width={1352} height={384} priority className="h-7 w-auto" />
        </Link>

        <nav className="ml-auto hidden items-center gap-7 lg:flex">
          {nav.map((n) => {
            const active = path === n.href || path.startsWith(n.href + "/");
            return (
              <Link
                key={n.href}
                href={n.href}
                className={`text-[14.5px] transition ${active ? "font-semibold text-brand" : "text-muted hover:text-ink"}`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2.5 lg:ml-0">
          <Link
            href="/work"
            className="hidden rounded-full border border-line px-4 py-2.5 text-[13.5px] font-semibold transition hover:border-brand sm:inline-flex"
          >
            Our work
          </Link>
          <Link
            href="/contact"
            className="rounded-full bg-brand px-4 py-2.5 text-[13.5px] font-semibold text-white transition hover:bg-bright"
          >
            Get a proposal
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={open}
            className="grid h-9 w-9 place-items-center rounded-full border border-line lg:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 stroke-ink" fill="none" strokeWidth={2} strokeLinecap="round">
              {open ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-line bg-white px-5 py-3 lg:hidden">
          {[...nav, { href: "/contact", label: "Contact" }].map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="block border-b border-line py-3 text-[15px] font-medium last:border-0"
            >
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}