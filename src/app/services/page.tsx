import type { Metadata } from "next";
import ServicesHeroSection from "@/src/components/sections/services/ServicesHeroSection";
import ServicesListSection from "@/src/components/sections/services/ServicesListSection";
import WhyEmployersSection from "@/src/components/sections/services/WhyEmployersSection";
import JobsFeaturesSection from "@/src/components/sections/services/JobsFeaturesSection";
import CTASection from "@/src/components/sections/home/CTASection";

export const metadata: Metadata = {
  title: "Our Services – TalenMo",
  description:
    "Explore TalenMo's tailored talent solutions including permanent recruitment, contract staffing, and graduate placement for MSMEs.",
};

export default function ServicesPage() {
  return (
    <main>
      <ServicesHeroSection />
      <ServicesListSection />
      <WhyEmployersSection />
      <JobsFeaturesSection />
      <CTASection />
    </main>
  );
}