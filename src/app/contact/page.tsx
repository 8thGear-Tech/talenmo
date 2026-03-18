import type { Metadata } from "next";
import ContactHeroSection from "@/src/components/sections/contact/ContactHeroSection";
import MapSection from "@/src/components/sections/contact/MapSection";
import ContactInfoSection from "@/src/components/sections/contact/ContactInfoSection";
import CTASection from "@/src/components/sections/home/CTASection";

export default function ContactPage() {
  return (
    <main>
      <ContactHeroSection />
      <MapSection />
      <ContactInfoSection />
      <CTASection />
    </main>
  );
}