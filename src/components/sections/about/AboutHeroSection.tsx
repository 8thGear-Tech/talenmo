export default function AboutHeroSection() {
  return (
    <section className="relative h-[400px] md:h-[480px] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/about/hero.jpeg')" }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#0D1B2A]/70" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
          Welcome to TalenMo
        </h1>
        <p className="text-gray-300 text-sm md:text-base leading-relaxed">
          Powering business growth through smart talent sourcing and workforce solutions.
          <br className="hidden md:block" />
          Enabling MSMEs and startups to scale with the right people, at the right time.
        </p>
      </div>
    </section>
  );
}