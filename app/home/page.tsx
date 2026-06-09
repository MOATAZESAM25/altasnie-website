import HeroSection from "@/components/home/HeroSection";
import WhyAltasnieSection from "@/components/home/WhyAltasnieSection";
import IndustriesSection from "@/components/home/IndustriesSection";
import ProductUniverseSection from "@/components/home/ProductUniverseSection";
import RFQSection from "@/components/home/RFQSection";
import PaymentTermsSection from "@/components/home/PaymentTermsSection";
import Footer from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <main className="bg-[#06131d] text-white">
      <HeroSection />
      <WhyAltasnieSection />
      <ProductUniverseSection />
      <IndustriesSection />
      <PaymentTermsSection />   
      <RFQSection />
      <Footer />
    </main>
  );
}