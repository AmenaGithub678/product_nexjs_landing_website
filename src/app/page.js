import Image from "next/image";
import Hero from "./components/Hero";
import ProductHighlights from "./components/ProductHighlights";
import DailyDealBanner from "./components/DailyDealBanner";
import ExplosiveDealBanner from "./components/ExplosiveDealBanner";

export default function Home() {
  return (
    <section>
      <Hero></Hero>
      <ProductHighlights></ProductHighlights>
      <DailyDealBanner></DailyDealBanner>
    </section>
  );
}
