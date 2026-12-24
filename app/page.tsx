import Hero from "@/components/Hero";
import Services from "@/components/Services";
import KeyFeatures from "@/components/KeyFeatures";
import Industries from "@/components/Industries";
import Work from "@/components/Work";
import BuiltWith from "@/components/BuiltWith";
import Engagement from "@/components/Engagement";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <KeyFeatures />
      <Industries />
      <Work />
      <BuiltWith />
      <Engagement />
      <Faq />
      <CtaBand />
      <Contact />
    </>
  );
}