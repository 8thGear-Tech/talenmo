export default function ServicesHeroSection() {
  return (
    <section className="relative h-[360px] md:h-[420px] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/services/hero.jpeg')" }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#0D1B2A]/65" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-5 leading-tight">
          Our Services
        </h1>
        <p className="text-gray-300 text-sm md:text-base leading-relaxed">
          At TalenMo, we provide tailored talent solutions that help businesses grow and
          professionals access meaningful opportunities. Our services are designed to meet
          the evolving workforce needs of startups, MSMEs, and growing organisations.
        </p>
      </div>
    </section>
  );
}