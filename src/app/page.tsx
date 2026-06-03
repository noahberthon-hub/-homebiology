import HeroSection from "@/components/home/HeroSection";
import ValueProposition from "@/components/home/ValueProposition";
import HowItWorks from "@/components/home/HowItWorks";
import FeaturedManufacturers from "@/components/home/FeaturedManufacturers";
import StatsSection from "@/components/home/StatsSection";
import Testimonials from "@/components/home/Testimonials";
import CTASection from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ValueProposition />
      <HowItWorks />
      <FeaturedManufacturers />
      <StatsSection />
      <Testimonials />
      <CTASection />
    </>
  );
}
