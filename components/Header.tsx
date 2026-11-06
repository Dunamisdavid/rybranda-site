"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const nav = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/solutions", label: "Solutions" },
  { href: "/industries", label: "Industries" },
  { href: "/work", label: "Work" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link href="/" className="shrink-0">
          <Image src="/rybranda-logo.svg" alt="Rybranda" width={168} height={42} priority />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              className="relative py-1 text-sm font-medium text-muted transition-colors hover:text-purple
                         after:absolute after:-bottom-0.5 after:left-0 after:h-[2px] after:w-0 after:bg-gold
                         after:transition-all hover:after:w-full"
            >
              {i.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="rounded-full bg-purple px-5 py-2.5 text-sm font-semibold text-white
                       transition hover:bg-purple-deep"
          >
            Start a conversation
          </Link>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          aria-expanded={open}
          className="lg:hidden"
        >
          <span className="block h-0.5 w-6 bg-purple" />
          <span className="mt-1.5 block h-0.5 w-6 bg-purple" />
          <span className="mt-1.5 block h-0.5 w-4 bg-gold" />
        </button>
      </div>

      {open && (
        <nav className="border-t border-line bg-white px-5 pb-6 pt-2 lg:hidden">
          {nav.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              onClick={() => setOpen(false)}
              className="block border-b border-line/60 py-3.5 font-medium text-ink"
            >
              {i.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-5 block rounded-full bg-purple px-5 py-3 text-center font-semibold text-white"
          >
            Start a conversation
          </Link>
        </nav>
      )}
    </header>
  );
}