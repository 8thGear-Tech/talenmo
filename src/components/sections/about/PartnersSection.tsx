import Image from "next/image";
import { PARTNERS } from "@/src/data/aboutData";

export default function PartnersSection() {
  return (
    <section className="bg-[#F4F7FB] py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-10">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#0D1B2A] mb-2">
            Amazing Companies Our Talents Have Worked With
          </h2>
          <p className="text-gray-500 text-sm">
            Some of the companies that have worked with our talents and have given amazing feedback.
          </p>
        </div>

        {/* Logos */}
        <div className="flex flex-wrap items-center gap-10 md:gap-16">
          {PARTNERS.map((partner) => (
            <div key={partner.name} className="relative h-14 w-32">
              <Image
                src={partner.logo}
                alt={partner.name}
                fill
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}