import type { Metadata } from "next";
import BlogHeroSection from "@/src/components/sections/blog/BlogHeroSection";
import BlogGridSection from "@/src/components/sections/blog/BlogGridSection";
import CTASection from "@/src/components/sections/home/CTASection";

export const metadata: Metadata = {
  title: "Blog – TalenMo",
  description:
    "Practical recruitment advice, HR guidance, and workforce management insights designed specifically for MSMEs.",
};

export default function BlogPage() {
  return (
    <main>
      <BlogHeroSection />
      <BlogGridSection />
      <CTASection />
    </main>
  );
}