import Link from "next/link";

const CONTACT_CARDS = [
  {
    icon: (
      <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    label: "Make a Call",
    value: "+234 803 201 0124",
    href: "tel:+2348032010124",
    underline: true,
  },
  {
    icon: (
      <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: "Send Email",
    value: "Info@talenmo.biz",
    href: "mailto:Info@talenmo.biz",
    underline: true,
  },
  {
    icon: (
      <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: "Visit our Office",
    value: "41 CMD Road, Magodo, Lagos.",
    href: null,
    underline: false,
  },
];

export default function ContactInfoSection() {
  return (
    <section className="bg-[#F4F7FB] py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CONTACT_CARDS.map((card) => (
            <div
              key={card.label}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col gap-4"
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-full bg-[#0D1B2A] flex items-center justify-center">
                {card.icon}
              </div>

              {/* Label */}
              {card.href ? (
                <Link
                  href={card.href}
                  className="font-bold text-[#0D1B2A] text-base underline hover:text-[#003366] transition-colors"
                >
                  {card.label}
                </Link>
              ) : (
                <p className="font-bold text-[#0D1B2A] text-base">{card.label}</p>
              )}

              {/* Value */}
              {card.href ? (
                <Link
                  href={card.href}
                  className="text-gray-500 text-sm hover:text-[#003366] transition-colors"
                >
                  {card.value}
                </Link>
              ) : (
                <p className="text-gray-500 text-sm">{card.value}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}