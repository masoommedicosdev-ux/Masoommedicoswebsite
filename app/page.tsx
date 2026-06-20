import { HeroSection } from "@/features/home/hero-section";
import { FeaturesSection } from "@/features/home/features-section";
import { CategoriesSection } from "@/features/home/categories-section";
import { WhyChooseUsSection } from "@/features/home/why-choose-section";
import { PreviewSections } from "@/features/home/preview-sections";
import { CeoSection } from "@/features/home/ceo-section";
import { FAQSection, CTASection } from "@/features/home/faq-cta-sections";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <CategoriesSection />
      <WhyChooseUsSection />
      <PreviewSections />
      <CeoSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
