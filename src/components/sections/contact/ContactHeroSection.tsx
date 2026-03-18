export default function ContactHeroSection() {
  return (
    <section className="relative h-[360px] md:h-[420px] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/contact/hero.jpeg')" }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#0D1B2A]/65" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
          Contact Us
        </h1>
        <p className="text-gray-300 text-sm md:text-base leading-relaxed">
          Get in touch with TalenMo to discuss your hiring needs and discover how we can
          help your team grow.
        </p>
      </div>
    </section>
  );
}