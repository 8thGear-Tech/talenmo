import { SERVICES } from "@/src/data/siteData";
import Section from "@/src/components/ui/Section";
import SectionLabel from "@/src/components/ui/SectionLabel";
import Button from "@/src/components/ui/Button";

export default function ServicesSection() {
  return (
    <Section background="light" id="services">
      <div className="text-center mb-12">
        <SectionLabel text="Our Services" className="justify-center" />
        <h2 className="text-3xl md:text-4xl font-extrabold text-[#0D1B2A]">
          Tailored Talent Solutions to Drive Growth
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {SERVICES.map((service) => (
          <div
            key={service.title}
            className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-200 border border-gray-100"
          >
            <h3 className="font-bold text-[#0D1B2A] text-base mb-3">{service.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
          </div>
        ))}
      </div>

      <div className="text-center">
        <Button href="/services" variant="outline">
          Explore Our Services →
        </Button>
      </div>
    </Section>
  );
}