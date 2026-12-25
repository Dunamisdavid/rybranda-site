import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Work from "@/components/Work";
import Industries from "@/components/Industries";
import BuiltWith from "@/components/BuiltWith";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
    title: "Client work — Rybranda",
    description:
        "Systems delivered for clients across financial services, insurance, distribution, education, fashion and agriculture. 20+ projects, references on request.",
};

export default function WorkPage() {
    return (
        <>
            <PageHero
                eyebrow="Client work"
                title={<>Work we have <span className="text-bright">delivered</span></>}
                lede="Twenty-odd projects across five sectors. Most sit inside private operations and cannot be shown publicly, so what follows is the work we can name — plus an offer to walk you through the rest with references."
            />
            <Work />
            <Industries />
            <BuiltWith />
            <CtaBand />
        </>
    );
}