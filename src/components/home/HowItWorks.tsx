import SectionHeader from "@/components/ui/SectionHeader";
const STEPS = [
  { number: "01", title: "Explore", description: "Browse our catalogue of carefully selected makers. Filter by country, specialty, style, or budget to find the studio that fits your project." },
  { number: "02", title: "Connect", description: "Send your enquiry directly to the maker. Describe your project, dimensions, and preferred materials. Makers typically reply within 48 hours." },
  { number: "03", title: "Create", description: "Collaborate with the artisan to bring your piece to life. Every order is unique, handcrafted in workshops around the world." },
];
export default function HowItWorks() {
  return (
    <section className="section-padding">
      <div className="container-main">
        <div className="text-center mb-16"><SectionHeader eyebrow="How It Works" title="Simple. Direct. Artisanal." align="center" /></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {STEPS.map((step, i) => (
            <div key={step.number} className="relative">
              {i < STEPS.length - 1 && <div className="hidden md:block absolute top-6 left-1/2 w-full h-px bg-sand-200" />}
              <div className="relative space-y-4">
                <div className="w-12 h-12 flex items-center justify-center border border-sand-300 bg-cream"><span className="font-serif text-lg font-light text-sand-500">{step.number}</span></div>
                <h3 className="font-serif text-2xl font-light text-charcoal">{step.title}</h3>
                <p className="font-sans text-sm leading-relaxed text-sand-600">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
