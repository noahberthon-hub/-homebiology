import SectionHeader from "@/components/ui/SectionHeader";
const TESTIMONIALS = [
  { quote: "Through HomeBiology I discovered Skovly Atelier in Norway. The table they made for us has become the centrepiece of our dining room. A level of craft you simply can't find anywhere else.", author: "Camille D.", location: "Paris, France", project: "Custom dining table" },
  { quote: "We needed a reliable supplier for our boutique hotel in Lyon. Atlas Craft in Morocco exceeded every expectation — impeccable quality, deadlines met, perfect communication.", author: "Thomas & Marie R.", location: "Lyon, France", project: "Hotel furniture, 22 rooms" },
  { quote: "I'm an interior architect and HomeBiology is now my first stop for sourcing unique pieces. The transparency with the makers is a real differentiator.", author: "Sofia M.", location: "Brussels, Belgium", project: "Private residential project" },
];
export default function Testimonials() {
  return (
    <section className="section-padding">
      <div className="container-main">
        <div className="mb-12 text-center"><SectionHeader eyebrow="Trusted by our clients" title="What they say" align="center" /></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.author} className="bg-sand-50 p-8 space-y-5 border-t-2 border-forest-400">
              <svg className="w-8 h-8 text-sand-300" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" /></svg>
              <p className="font-sans text-sm leading-relaxed text-sand-600 italic">{t.quote}</p>
              <div className="pt-2 border-t border-sand-200">
                <p className="font-sans text-sm font-medium text-charcoal">{t.author}</p>
                <p className="font-sans text-xs text-sand-500">{t.location} · {t.project}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
