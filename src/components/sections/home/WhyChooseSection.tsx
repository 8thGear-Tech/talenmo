import Image from "next/image";
import { WHY_CHOOSE } from "@/src/data/siteData";
import SectionLabel from "@/src/components/ui/SectionLabel";

export default function WhyChooseSection() {
  return (
    <section className="bg-[#0D1B2A] py-20" id="why-us">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <div>
            <SectionLabel text="Why Choose Us" className="[&_span]:text-[#7BA7D4]" />
            <div className="mt-6 space-y-6">
              {WHY_CHOOSE.map((item) => (
                <div key={item.text} className="flex items-center gap-4">
                  <span className="text-[#4A9EFF] text-2xl">✦</span>
                  <p className="text-white font-semibold text-lg">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Image */}
          <div className="relative rounded-2xl overflow-hidden h-80 md:h-[420px]">
            <Image
              src="/images/home/whychooseus.jpg"
              alt="Team working together"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}