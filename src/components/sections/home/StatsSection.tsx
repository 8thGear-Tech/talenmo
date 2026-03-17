import { STATS } from "@/src/data/siteData";

// const iconMap: Record<string, JSX.Element> = {
const icons: Record<string, React.ReactNode> = {
  N: (
    <span className="text-white font-bold text-sm">N</span>
  ),
  team: (
    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a4 4 0 00-4-4h-1M9 20H4v-2a4 4 0 014-4h1m4 6v-2a4 4 0 00-4-4H9a4 4 0 00-4 4v2m8-10a4 4 0 100-8 4 4 0 000 8z" />
    </svg>
  ),
  leaf: (
    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3a14 14 0 0114 14M5 3c0 9.941 8.059 18 18 18" />
    </svg>
  ),
  focus: (
    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3zm0 0V4m0 16v-4m8-4h-4M8 12H4" />
    </svg>
  ),
};

export default function StatsSection() {
  return (
    <section className="bg-[#F4F7FB] py-14">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat) => (
            <div key={stat.title} className="flex flex-col items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-[#003366] flex items-center justify-center shrink-0">
                {icons[stat.icon]}
              </div>
              <div>
                <h3 className="font-bold text-[#0D1B2A] text-sm mb-1">{stat.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{stat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}