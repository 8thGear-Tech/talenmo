import { CORE_VALUES } from "@/src/data/aboutData";
import SectionLabel from "@/src/components/ui/SectionLabel";

export default function CoreValuesSection() {
  return (
    <section className="bg-[#0D1B2A] py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <SectionLabel text="Our Core Values" className="justify-center [&_span]:text-[#7BA7D4]" />
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-2">
            The Values That Drive Us And We Stand For
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CORE_VALUES.map((value) => (
            <div
              key={value.title}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors duration-200"
            >
              <h3 className="font-bold text-white text-base mb-3">{value.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}