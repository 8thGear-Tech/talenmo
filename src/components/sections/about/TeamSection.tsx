import Image from "next/image";
import Link from "next/link";
import { TEAM_MEMBERS } from "@/src/data/aboutData";
import SectionLabel from "@/src/components/ui/SectionLabel";

export default function TeamSection() {
  return (
    <section className="bg-[#F4F7FB] py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <SectionLabel text="The Team" className="justify-center" />
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#0D1B2A] mt-2">
            Meet Our Team
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-12">
          {TEAM_MEMBERS.map((member) => (
            <div key={member.name} className="flex flex-col items-center text-center">
              {/* Avatar */}
              <div className="relative w-28 h-28 rounded-full overflow-hidden mb-4 shadow-md">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Info */}
              <h3 className="font-bold text-[#0D1B2A] text-sm">{member.name}</h3>
              <p className="text-gray-500 text-xs mt-1 mb-2">{member.role}</p>

              {/* LinkedIn */}
              <Link
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-6 h-6 bg-[#003366] rounded flex items-center justify-center hover:bg-[#002244] transition-colors"
                aria-label={`${member.name} LinkedIn`}
              >
                <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}