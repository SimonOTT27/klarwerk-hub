import Hero from "@/components/home/Hero";
import ProductGrid from "@/components/home/ProductGrid";
import WhySection from "@/components/home/WhySection";
import VeyraScoutSection from "@/components/home/VeyraScoutSection";
import PricingSection from "@/components/home/PricingSection";
import CustomSection from "@/components/home/CustomSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductGrid />
      <WhySection />
      <VeyraScoutSection />
      <PricingSection />
      <CustomSection />
    </>
  );
}
