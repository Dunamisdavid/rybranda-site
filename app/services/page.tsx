import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Services from "@/components/Services";
import KeyFeatures from "@/components/KeyFeatures";
import Engagement from "@/components/Engagement";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
    title: "Services — Rybranda",
    description:
        "Operations systems, conversational AI, automation and web applications. Fixed scope, fixed price, built to keep working on unreliable networks.",
};

export default function ServicesPage() {
    return (
        <>
            <PageHero
                eyebrow="Services"
                title={<>Built around the problem, not the <span className="text-bright">technology</span></>}
                lede="Start with the problem. The technology comes after. Every engagement ends with something written down — a scope, a price and a recommendation you can act on even if you never hire us."
            />
            <Services />
            <KeyFeatures />
            <Engagement />
            <Faq />
            <CtaBand />
        </>
    );
}