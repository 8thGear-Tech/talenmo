import Link from "next/link";
import { FOOTER_SECTIONS } from "@/src/data/siteData";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 pt-14 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-9 h-9 rounded-full bg-[#003366] flex items-center justify-center">
                <span className="text-white font-bold text-sm">T</span>
              </div>
              <span className="font-bold text-[#003366] text-lg">TalenMo</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              Connecting Top Talent with the Right Opportunities
            </p>
          </div>

          {/* Footer Sections */}
          {FOOTER_SECTIONS.map((section) => (
            <div key={section.title}>
              <h4 className="font-semibold text-gray-800 mb-4 text-sm">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-500 hover:text-[#003366] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Address */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-4 text-sm">Address</h4>
            <p className="text-sm text-gray-500 leading-relaxed">
              41 CMD Road, Magodo, Lagos.
            </p>
            <p className="text-sm text-gray-500 mt-2">
              <span className="font-medium text-gray-700">Call Us:</span>{" "}
              <a href="tel:+2348031010174" className="hover:text-[#003366] transition-colors">
                +234 803 201 0124
              </a>
            </p>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-6 text-center">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} TalenMo. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}