import { SERVICES_LIST } from "@/src/data/servicesData";
import SectionLabel from "@/src/components/ui/SectionLabel";

export default function ServicesListSection() {
  return (
    <section className="bg-white py-20" id="all-services">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <SectionLabel text="All Services" className="justify-center" />
          <p className="text-gray-500 text-sm mt-2 max-w-lg mx-auto">
            We support employers with efficient, reliable, and cost-effective recruitment
            solutions tailored to their business goals.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          {SERVICES_LIST.map((service) => (
            <div key={service.id} id={service.id} className="flex flex-col items-center">
              <h3 className="font-bold text-[#0D1B2A] text-lg mb-4">{service.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}