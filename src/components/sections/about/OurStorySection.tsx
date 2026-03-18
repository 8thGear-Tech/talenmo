import Image from "next/image";
import SectionLabel from "@/src/components/ui/SectionLabel";

export default function OurStorySection() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-lg h-80 md:h-[400px]">
            <Image
              src="/images/about/story.jpeg"
              alt="TalenMo team"
              fill
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div>
            <SectionLabel text="Our Story" />
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0D1B2A] leading-snug mb-5">
              Building high performing teams for Africa&apos;s next generation of businesses
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              Founded in 2026, TalenMo is committed to delivering recruitment solutions
              that help businesses grow and individuals succeed. TalenMo is powered by
              experienced professionals who understand both talent and business needs,
              ensuring the right fit every time. We promote long-term workforce solutions
              that support business continuity, talent growth, and sustainable
              organisational development.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}