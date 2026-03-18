import { WHY_EMPLOYERS } from "@/src/data/servicesData";
import SectionLabel from "@/src/components/ui/SectionLabel";

export default function WhyEmployersSection() {
  return (
    <section className="bg-[#EAF2FB] py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-10">
          <SectionLabel text="Why Employers Choose TalenMo" className="justify-center" />
        </div>

        <ul className="flex flex-col items-center gap-4">
          {WHY_EMPLOYERS.map((item) => (
            <li key={item} className="flex items-center gap-3 text-[#0D1B2A] text-sm font-medium">
              <svg
                className="w-4 h-4 text-[#003366] shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}