import type { Metadata } from "next";
import AboutHeroSection from "@/src/components/sections/about/AboutHeroSection";
import OurStorySection from "@/src/components/sections/about/OurStorySection";
import PartnersSection from "@/src/components/sections/about/PartnersSection";
import CoreValuesSection from "@/src/components/sections/about/CoreValuesSection";
import MissionVisionSection from "@/src/components/sections/about/MissionVisionSection";
import TeamSection from "@/src/components/sections/about/TeamSection";
import CTASection from "@/src/components/sections/home/CTASection";

export const metadata: Metadata = {
  title: "About Us – TalenMo",
  description:
    "Learn about TalenMo's story, mission, values, and the team powering Africa's next generation of businesses.",
};

export default function AboutPage() {
  return (
    <main>
      <AboutHeroSection />
      <OurStorySection />
      <PartnersSection />
      <CoreValuesSection />
      <MissionVisionSection />
      <TeamSection />
      <CTASection />
    </main>
  );
}