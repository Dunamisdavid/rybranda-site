import Link from "next/link";
import ArcMark from "./ArcMark";
import Image from "next/image";

const columns: { head: string; links: [string, string][] }[] = [
    {
        head: "Services",
        links: [
            ["Websites & web applications", "#services"],
            ["Operations & stock systems", "#services"],
            ["WhatsApp & conversational AI", "#services"],
            ["AI assistants & automation", "#services"],
        ],
    },
    {
        head: "How we work",
        links: [
            ["Diagnostic", "#engagement"],
            ["Build", "#engagement"],
            ["Retained", "#engagement"],
            ["Our architecture", "#architecture"],
        ],
    },
    {
        head: "Work",
        links: [
            ["Case studies", "#work"],
            ["Demo", "#demo"],
            ["Clients", "#clients"],
            ["FAQs", "#faq"],
        ],
    },
    {
        head: "Company",
        links: [
            ["About Rybranda", "#about"],
            ["Industries", "#industries"],
            ["Contact", "#contact"],
            ["Get a proposal", "#contact"],
        ],
    },
    {
        head: "Get in touch",
        links: [
            ["hello@rybranda.com", "#contact"],
            ["+234 907 603 3210", "#contact"],
            ["Abuja, Nigeria", "#contact"],
        ],
    },
];

const socials: [string, string][] = [
    ["X", "M17.5 3h3l-6.6 7.5L21.8 21h-6l-4.7-6-5.4 6H2.7l7-8L2.4 3h6.2l4.2 5.5L17.5 3Zm-1 16h1.7L7.6 4.7H5.8L16.5 19Z"],
    ["LinkedIn", "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.75V21h-4v-5.6c0-1.34-.03-3.07-1.9-3.07-1.9 0-2.2 1.46-2.2 2.97V21h-4V9Z"],
    ["Facebook", "M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5h1.65V3.6c-.3-.04-1.3-.13-2.45-.13-2.43 0-4.1 1.48-4.1 4.2v2.23H7.4V13h2.75v8h3.35Z"],
];

const legal = ["Privacy policy", "Terms of use", "Disclosure"];

const YEAR = new Date().getFullYear();

export default function Footer() {
    return (
        <footer className="border-t border-line bg-white">
            <div className="mx-auto max-w-6xl px-5 pt-12 lg:px-8">
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[repeat(4,1fr)_1.3fr]">
                    {columns.map((c) => (
                        <div key={c.head}>
                            <h4 className="text-sm font-semibold tracking-[-0.01em]">{c.head}</h4>
                            <ul className="mt-4 grid gap-2.5">
                                {c.links.map(([label, href]) => (
                                    <li key={label}>
                                        <Link href={href} className="text-[13.4px] text-muted hover:text-brand">
                                            {label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>

                            {c.head === "Get in touch" && (
                                <div className="mt-5 flex items-center gap-2.5">
                                    <span className="mr-1 text-[13.4px] text-muted">Follow us</span>
                                    {socials.map(([label, path]) => (
                                        <a
                                            key={label}
                                            href="#top"
                                            aria-label={label}
                                            className="grid h-8 w-8 place-items-center rounded-full border border-line text-muted hover:border-brand hover:text-brand"
                                        >
                                            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden>
                                                <path d={path} />
                                            </svg>
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <div className="mt-11 flex flex-wrap items-center justify-between gap-3.5 border-t border-line py-5">
                    <span className="text-[12.5px] text-muted">
                        © {YEAR} Rybranda Technology Solutions
                    </span>

                    <Link href="#top" className="flex items-center">
                        <Image
                            src="/rybranda-logo.svg"
                            alt="Rybranda"
                            width={1356}
                            height={388}
                            className="h-7 w-auto"
                        />
                    </Link>

                    <div className="flex flex-wrap gap-5">
                        {legal.map((l) => (
                            <Link key={l} href="#" className="text-[12.5px] text-muted hover:text-brand">
                                {l}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}