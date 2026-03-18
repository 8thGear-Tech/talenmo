export default function BlogHeroSection() {
  return (
    <section className="relative h-[360px] md:h-[420px] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/blog/hero.jpeg')" }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#0D1B2A]/65" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-5 leading-tight">
          TalenMo Blog!
        </h1>
        <p className="text-gray-300 text-sm md:text-base leading-relaxed">
          Practical recruitment advice, HR guidance, and workforce management insights
          designed specifically for MSMEs. We share what works, what to avoid, and how to
          build reliable teams.
        </p>
      </div>
    </section>
  );
}