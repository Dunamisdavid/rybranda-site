import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
    title: "Our products — Rybranda",
    description:
        "Platforms Rybranda owns and operates. Client work funds them; they are where the company is going.",
};

const live = [
    {
        name: "Naija Lingo",
        role: "Education",
        status: "Deployed",
        d: "A platform for learning Nigerian languages — structured lessons, native audio and practice, built end to end.",
        notes: ["Full-stack", "Audio library", "Live"],
    },
    {
        name: "Steward of the Word",
        role: "Study tools",
        status: "Deployed",
        d: "A full-stack Bible study application — reading, structured study and personal notes in one place.",
        notes: ["Full-stack", "Web app"],
    },
];

const building = [
    {
        name: "SyncPlay",
        role: "Desktop & mobile",
        d: "Scheduled audio and video playback, built twice over — a Windows desktop application and a native Android app.",
    },
    {
        name: "Wisdom Corner",
        role: "Retail · Books",
        d: "A book ecosystem: catalogue, inventory and sourcing, with a scraper keeping thousands of titles current. The public platform is still being built.",
    },
];

export default function ProductsPage() {
    return (
        <>
            <PageHero
                eyebrow="Our own products"
                title={<>We build for clients, and we build for <span className="text-bright">ourselves</span></>}
                lede="Rybranda is a technology company, not a job shop. Consulting pays the bills and teaches us which problems recur; the products are what we do with that knowledge. Both are listed honestly below, including what is not finished."
            />

            <section className="bg-white">
                <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-[88px]">
                    <SectionHead eyebrow="Running now" title="Platforms we own and operate" />
                    <div className="mt-12 grid gap-4 sm:grid-cols-2">
                        {live.map((p) => (
                            <article key={p.name} className="flex flex-col rounded-[18px] border border-line p-7 transition hover:border-brand">
                                <div className="flex items-center justify-between gap-4">
                                    <p className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-gold-ink">{p.role}</p>
                                    <p className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-ok">{p.status}</p>
                                </div>
                                <h3 className="mt-3 text-[21px]">{p.name}</h3>
                                <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted">{p.d}</p>
                                <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                                    {p.notes.map((n) => (
                                        <span key={n} className="rounded-full border border-line px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted">
                                            {n}
                                        </span>
                                    ))}
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="border-t border-line bg-white">
                <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-[88px]">
                    <SectionHead
                        eyebrow="In development"
                        title="Being built now"
                        support="Listed here because they exist, not because they are finished. We move them above when they have users."
                    />
                    <div className="mt-11 grid gap-4 sm:grid-cols-2">
                        {building.map((p) => (
                            <article key={p.name} className="rounded-[18px] border border-dashed border-line p-7">
                                <div className="flex items-center justify-between gap-4">
                                    <p className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-gold-ink">{p.role}</p>
                                    <p className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-warn">In build</p>
                                </div>
                                <h3 className="mt-3 text-[21px]">{p.name}</h3>
                                <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted">{p.d}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <CtaBand />
        </>
    );
}