const STATS = [
  { value: "47", label: "Countries represented" },
  { value: "200+", label: "Selected makers" },
  { value: "12,000+", label: "Projects completed" },
  { value: "98%", label: "Satisfied clients" },
];
export default function StatsSection() {
  return (
    <section className="bg-charcoal py-20">
      <div className="container-main">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center space-y-2">
              <p className="font-serif font-light text-cream" style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>{stat.value}</p>
              <p className="font-sans text-xs tracking-widest uppercase text-sand-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
