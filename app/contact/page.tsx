import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact — Rybranda",
  description: "Send a brief. We respond within one working day with scope, options and a straight recommendation.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Tell us what is slowing the business <span className="text-bright">down</span></>}
        lede="Send the brief. We come back within one working day — with scope, costed options and a straight recommendation, including when that recommendation is to build less."
      />
      <Contact />
    </>
  );
}