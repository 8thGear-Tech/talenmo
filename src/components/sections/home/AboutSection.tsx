import Image from "next/image";
import Button from "@/src/components/ui/Button";
import SectionLabel from "@/src/components/ui/SectionLabel";

const ABOUT_POINTS = [
  "Connecting people",
  "Powering progress",
  "Talent that drives growth",
];

export default function AboutSection() {
  return (
    <section className="bg-white py-20" id="about">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-lg h-80 md:h-[420px]">
            <Image
              src="/images/home/about.jpg"
              alt="TalenMo team meeting"
              fill
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div>
            <SectionLabel text="About Us" />
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0D1B2A] leading-snug mb-5">
              Bridging skilled talent and growing businesses for sustainable impact
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              TalenMo is a professional recruitment and talent solutions firm dedicated to
              sourcing, screening, and placing the right people in the right roles across
              various MSMEs industries.
            </p>

            <ul className="space-y-2 mb-8">
              {ABOUT_POINTS.map((point) => (
                <li key={point} className="flex items-center gap-2 text-sm font-medium text-[#0D1B2A]">
                  <span className="w-5 h-5 rounded-full bg-[#003366] flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <Button href="/about" variant="outline">
              Learn More →
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}