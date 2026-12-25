import Hero from "@/components/Hero";
import Problems from "@/components/Problems";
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
      <Problems />
      <AiBand />
      <Work limit={3} />
      <ProductStrip />
      <Industries />
      <BuiltWith />
      <CtaBand />
    </>
  );
}