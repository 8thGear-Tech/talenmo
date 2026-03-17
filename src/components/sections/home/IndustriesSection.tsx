import { INDUSTRIES } from "@/src/data/siteData";
import Section from "@/src/components/ui/Section";
import SectionLabel from "@/src/components/ui/SectionLabel";

const IndustryIcon = ({ type }: { type: string }) => {
//   const icons: Record<string, JSX.Element> = {
const icons: Record<string, React.ReactNode> = {
    finance: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3zM3 12a9 9 0 1118 0A9 9 0 013 12z" />
      </svg>
    ),
    tech: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    health: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    admin: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 4H6a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-2m-4-1v8m0 0l-3-3m3 3l3-3" />
      </svg>
    ),
    sales: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    creative: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  };

  return (
    <div className="w-10 h-10 rounded-full bg-[#EEF3FA] text-[#003366] flex items-center justify-center shrink-0">
      {icons[type]}
    </div>
  );
};

export default function IndustriesSection() {
  return (
    <Section background="white" id="industries">
      <div className="text-center mb-12">
        <SectionLabel text="Industries We Serve" className="justify-center" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {INDUSTRIES.map((industry) => (
          <div key={industry.title} className="flex gap-4 items-start">
            <IndustryIcon type={industry.icon} />
            <div>
              <h3 className="font-bold text-[#0D1B2A] text-sm mb-2">{industry.title}</h3>
              <p className="text-gray-500 text-xs leading-relaxed">{industry.description}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}