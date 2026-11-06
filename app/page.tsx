import Hero from "@/components/Hero";
import Practice from "@/components/Practice";
import KeyFeatures from "@/components/KeyFeatures";
import Services from "@/components/Services";
import Industries from "@/components/Industries";   // new
import Demo from "@/components/Demo";
import Work from "@/components/Work";
import BuiltWith from "@/components/BuiltWith";
import About from "@/components/About";             // new
import Testimonials from "@/components/Testimonials";
import Engagement from "@/components/Engagement";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Practice />
      <KeyFeatures />
      <Services />
      <Industries />
      <Demo />
      <Work />
      <BuiltWith />
      <About />
      <Testimonials />
      <Engagement />
      <Faq />
      <CtaBand />
      <Contact />
    </>
  );
}