"use client";
import Link from "next/link";
import { useState } from "react";
import ArcMark from "./ArcMark";
import Image from "next/image";

const nav: [string, string][] = [
  ["Services", "#services"],
  ["Industries", "#industries"],
  ["Work", "#work"],
  ["How we work", "#engagement"],
  ["Contact", "#contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 lg:px-8">
        <Link href="#top" className="flex flex-none items-center">
          <Image
            src="/rybranda-logo.png"
            alt="Rybranda"
            width={1352}
            height={384}
            priority
            className="h-7 w-auto"
          />
        </Link>

        <nav className="hidden gap-7 lg:flex">
          {nav.map(([label, href]) => (
            <Link key={label} href={href} className="text-[13.5px] font-medium text-muted hover:text-ink">
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-none items-center gap-2">
          <Link
            href="#work"
            className="hidden rounded-full border border-line px-5 py-2.5 text-[13.5px] font-semibold hover:border-brand hover:text-brand sm:inline-flex"
          >
            Our work
          </Link>
          <Link
            href="#contact"
            className="rounded-full bg-brand px-5 py-2.5 text-[13.5px] font-semibold text-white transition hover:brightness-[1.35]"
          >
            Get a proposal
          </Link>
          <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu" className="lg:hidden">
            <span className="block h-0.5 w-6 bg-brand" />
            <span className="mt-1.5 block h-0.5 w-6 bg-brand" />
            <span className="mt-1.5 block h-0.5 w-4 bg-gold" />
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-line bg-white px-5 pb-5 lg:hidden">
          {nav.map(([label, href]) => (
            <Link
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className="block border-b border-line/70 py-3.5 font-medium"
            >
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}