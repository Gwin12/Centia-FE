import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ProductFeatureSection } from "@/components/ProductFeatureSection";
import { PressMarquee } from "@/components/PressMarquee";
import { CategoryCarousel } from "@/components/CategoryCarousel";
import { PersonalStylingSection } from "@/components/PersonalStylingSection";
import { UspBanner } from "@/components/UspBanner";
import { ElevateEverydaySection } from "@/components/ElevateEverydaySection";
import { CommitmentSection } from "@/components/CommitmentSection";
import { NewsletterAndFooter } from "@/components/NewsletterAndFooter";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#ffffff] text-[#0e0e0e]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ProductFeatureSection />
        <PressMarquee />
        <CategoryCarousel />
        <PersonalStylingSection />
        <UspBanner />
        <ElevateEverydaySection />
        <CommitmentSection />
      </main>
      <NewsletterAndFooter />
    </div>
  );
}
