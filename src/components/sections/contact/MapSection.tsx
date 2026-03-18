import Image from "next/image";
import SectionLabel from "@/src/components/ui/SectionLabel";

export default function MapSection() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <SectionLabel text="Map" className="justify-center" />
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#0D1B2A] mt-1 mb-3">
            Find us on Google
          </h2>
          <p className="text-gray-500 text-sm">
            Locate and visit us or send us a message for your next hiring project!
          </p>
        </div>

        {/* Map + Illustration side by side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Google Maps embed */}
          <div className="rounded-2xl overflow-hidden shadow-md border border-gray-100 h-[380px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.0!2d3.3792057!3d6.6018119!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b93b2b0000001%3A0x0!2s41+CMD+Road%2C+Magodo%2C+Lagos!5e0!3m2!1sen!2sng!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="TalenMo Office Location"
            />
          </div>

          {/* Illustration */}
          <div className="flex flex-col items-center justify-center gap-6 px-4">
            <div className="relative w-full max-w-sm h-64 md:h-80">
              <Image
                src="/images/contact/illustration.png"
                alt="TalenMo customer support illustration"
                fill
                className="object-contain"
              />
            </div>
            <div className="text-center">
              <p className="text-[#0D1B2A] font-semibold text-base mb-1">
                We&apos;re here to help
              </p>
              <p className="text-gray-500 text-sm leading-relaxed">
                Reach out via phone, email, or visit our office. Our team is ready to
                assist with all your recruitment needs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}