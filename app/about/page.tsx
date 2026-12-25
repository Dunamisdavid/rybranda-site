import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import CtaBand from "@/components/CtaBand";
import Talent from "@/components/Talent";

export const metadata: Metadata = {
    title: "About — Rybranda",
    description:
        "A technology company in Abuja building systems for businesses and products of its own. How we work, what we believe, and what we will tell you no about.",
};

const beliefs = [
    {
        t: "Start with the problem",
        d: "A brief that names a technology before it names a problem usually produces software nobody uses. We work backwards from what is actually slowing the business down.",
    },
    {
        t: "Build for the network you have",
        d: "Systems designed for reliable connectivity fail quietly where connectivity is not reliable. Ours keep working on the device and reconcile when the line comes back.",
    },
    {
        t: "Leave nothing locked",
        d: "Code, data and hosting accounts are in your name from the first day, documented for whoever comes after us. We would rather be kept than be hard to leave.",
    },
    {
        t: "Say no in writing",
        d: "Every engagement can end with a recommendation not to build. We have given that answer and lost the larger job, and we would rather do that than ship something that will not earn its cost.",
    },
];

export default function AboutPage() {
    return (
        <>
            <PageHero
                eyebrow="About"
                title={<>A technology company, built in <span className="text-bright">Abuja</span></>}
                lede="Rybranda builds intelligent systems, digital products and technology solutions for businesses and organisations — and develops platforms of its own. Eight years of engineering, twenty-odd systems delivered, across five sectors."
            />

            <section className="bg-white">
                <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-[88px]">
                    <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
                        <div>
                            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-bright">Why we exist</p>
                            <h2 className="mt-4 text-[clamp(26px,3.8vw,40px)] leading-[1.14]">
                                Most business software here is bought, not built
                            </h2>
                        </div>
                        <div className="grid gap-4 text-[15.5px] leading-relaxed text-muted">
                            <p>
                                A company buys a platform designed for somewhere else, discovers it assumes reliable power, reliable
                                internet and processes nobody here follows, and ends up running the real operation on WhatsApp and a
                                spreadsheet beside it.
                            </p>
                            <p>
                                That gap is the work. Systems built for the conditions they will actually run in, by people who have
                                shipped into those conditions — and who will tell you plainly when the honest answer is a cheaper one.
                            </p>
                            <p>
                                Consulting is how the company earns today. Products are where it is going: platforms we own, funded by the
                                client work and informed by it.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="border-t border-line bg-deep text-white">
                <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:grid-cols-2 lg:px-8 lg:py-[88px]">
                    <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold">Vision</p>
                        <p className="mt-4 text-[clamp(19px,2.4vw,26px)] leading-[1.35]">
                            We build technology for businesses, develop the people who build it, and turn what works into products of
                            our own.
                        </p>
                    </div>
                    <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold">Mission</p>
                        <p className="mt-4 text-[clamp(19px,2.4vw,26px)] leading-[1.35]">
                            To build intelligent systems for businesses, develop the people who build them, and turn what repeats into
                            products we own.
                        </p>
                    </div>
                </div>
            </section>

            <section className="border-t border-line bg-white">
                <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-[88px]">
                    <SectionHead eyebrow="How we work" title="Four things we hold to" />
                    <div className="mt-12 grid gap-4 sm:grid-cols-2">
                        {beliefs.map((b) => (
                            <article key={b.t} className="rounded-[18px] border border-line p-7">
                                <h3 className="text-[17px]">{b.t}</h3>
                                <p className="mt-2.5 text-[14px] leading-relaxed text-muted">{b.d}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <Talent />

            <CtaBand />
        </>
    );
}