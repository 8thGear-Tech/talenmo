import Image from "next/image";
import { JOBS_FEATURES } from "@/src/data/servicesData";
import SectionLabel from "@/src/components/ui/SectionLabel";
import Button from "@/src/components/ui/Button";
import jobssection from "@/src/assets/images/services/jobs-section.jpg";

export default function JobsFeaturesSection() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Image stack */}
          <div className="flex flex-col gap-4">
            <div className="relative rounded-xl overflow-hidden h-80 w-full shadow-md">
              <Image
                 src="/images/services/jobs-section.jpeg"
                alt="Jobs Section"
                // alt="Professional at work"
                fill
                className="object-cover object-top"
              />
            </div>
            {/* <div className="relative rounded-xl overflow-hidden h-56 w-full shadow-md">
              <Image
                src="/images/services/jobs-bottom.jpg"
                alt="Professional in suit"
                fill
                className="object-cover"
              />
            </div> */}
          </div>

          {/* Content */}
          <div>
            <SectionLabel text="Our Jobs Page Features" />
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#0D1B2A] mt-2 mb-6 leading-snug">
              Explore current job openings from our partner organisations.
            </h2>

            <ul className="space-y-3 mb-8">
              {JOBS_FEATURES.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-sm text-[#0D1B2A] font-medium">
                  <span className="w-5 h-5 rounded-full bg-[#003366] flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  {feature}
                </li>
              ))}
            </ul>

            <Button href="/services" variant="outline">
              View Open Roles →
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}