import StoreHero from "@/components/store/StoreHero";
import CategoryGrid from "@/components/store/CategoryGrid";
import StoreCTA from "@/components/store/StoreCTA";
import Footer from "@/components/layout/Footer";

export default function StorePage() {
  return (
    <main className="bg-[#041522] text-white">
      <StoreHero />
      <CategoryGrid />
      <StoreCTA />
      <Footer />
    </main>
  );
}