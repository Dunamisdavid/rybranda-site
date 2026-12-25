import Hero from "@/components/Hero";
import ServicesSummary from "@/components/ServicesSummary";
import AiBand from "@/components/AiBand";
import Work from "@/components/Work";
import ProductStrip from "@/components/ProductStrip";
import Industries from "@/components/Industries";
import BuiltWith from "@/components/BuiltWith";
import CtaBand from "@/components/CtaBand";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesSummary />
      <AiBand />
      <Work limit={3} />
      <ProductStrip />
      <Industries />
      <BuiltWith />
      <CtaBand />
    </>
  );
}