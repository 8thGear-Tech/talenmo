import Image from "next/image";
import Button from "@/src/components/ui/Button";

export default function HeroSection() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-[#0D1B2A] leading-tight mb-6">
              Your Recruitment Partner for{" "}
              <span className="text-[#003366]">MSME Growth</span>
            </h1>
            <p className="text-gray-500 text-base leading-relaxed mb-8 max-w-md">
              We support growing businesses with reliable recruitment solutions from
              sourcing, and screening to placement.
            </p>
            <div className="flex flex-wrap gap-4">
            
              <Button href="https://forms.gle/ifZy2fysFkBVUXSR6" size="lg" external>
  Hire Talent →
</Button>
              <Button href="/about" variant="outline" size="lg">
                Learn More
              </Button>
            </div>
          </div>

          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-xl h-80 md:h-[420px]">
            <Image
              src="/images/home/hero.jpg"
              alt="Team collaborating"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}