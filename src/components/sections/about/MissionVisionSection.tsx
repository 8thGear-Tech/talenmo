import SectionLabel from "@/src/components/ui/SectionLabel";

export default function MissionVisionSection() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Mission */}
          <div>
            <SectionLabel text="The Goal" />
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#0D1B2A] mt-2 mb-4">
              Our Mission
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              Our mission is to provide affordable, efficient, and tailored recruitment
              solutions that help MSMEs access the right talent at the right time. We are
              committed to simplifying hiring processes, delivering quality candidates, and
              supporting business growth through people-driven strategies.
            </p>
          </div>

          {/* Vision */}
          <div>
            <SectionLabel text="The Outlook" />
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#0D1B2A] mt-2 mb-4">
              Our Vision
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              To become the leading talent partner for MSMEs, empowering small and growing
              businesses with the right people to scale, compete, and succeed.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}