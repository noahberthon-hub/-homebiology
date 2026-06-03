import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/ui/Button";
import SectionHeader from "@/components/ui/SectionHeader";
export const metadata: Metadata = { title: "About", description: "The story and mission of HomeBiology." };
const TEAM = [
  { name: "Sophia Laurent", role: "Co-founder & Director", bio: "Former head of purchasing at a major luxury furniture distributor. 12 years travelling workshops around the world." },
  { name: "Marcus Chen", role: "Co-founder & CTO", bio: "Product engineer specialising in marketplace platforms. Passionate about craft since his encounter with Japanese luthiers." },
  { name: "Isabelle Moreau", role: "Head of Curation", bio: "Art historian and interior designer. She visits and evaluates every studio listed on HomeBiology." },
];
const VALUES = [
  { title: "Authenticity", description: "Every listed maker is visited and assessed by our team. No automated listings, no generic catalogues." },
  { title: "Transparency", description: "Clients contact makers directly. Our role is the connection and the quality guarantee — not opacity." },
  { title: "Sustainability", description: "We prioritise makers who work with certified materials, short supply chains, and responsible practices." },
  { title: "Diversity", description: "The most beautiful furniture doesn't come from one place. Norway, Japan, Colombia, Morocco — every tradition enriches our catalogue." },
];
export default function AboutPage() {
  return (
    <div className="min-h-screen pt-20">
      <div className="relative py-24 md:py-32 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=85')" }}>
        <div className="absolute inset-0 bg-charcoal/65" />
        <div className="relative container-main"><SectionHeader eyebrow="Our story" title="HomeBiology — why?" subtitle="Because the best furniture makers aren't always the most well-known." light /></div>
      </div>
      <section className="section-padding">
        <div className="container-main max-w-3xl mx-auto">
          <div className="space-y-6 font-sans text-base leading-relaxed text-sand-600">
            <p>HomeBiology was born from a simple observation: over twenty years visiting furniture fairs and artisan workshops, our co-founder Sophia Laurent had encountered dozens of extraordinary makers — in Thailand, Morocco, Lithuania, Mexico — whose work surpassed that of globally known brands, yet who had no international platform.</p>
            <p>The reason? The barrier to global markets. These artisans excel at their craft, not at digital marketing or export. The result: furniture of exceptional quality and authenticity, unknown beyond a local market.</p>
            <p>HomeBiology is the honest intermediary that was missing. We select rigorously, present with integrity, and connect directly. We are not a reseller — we are a bridge.</p>
          </div>
        </div>
      </section>
      <section className="section-padding bg-sand-50">
        <div className="container-main">
          <SectionHeader eyebrow="What we believe" title="Our values" className="mb-12" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {VALUES.map((v) => (<div key={v.title} className="p-6 bg-cream border border-sand-200 space-y-3"><h3 className="font-serif text-xl font-light text-charcoal">{v.title}</h3><p className="font-sans text-sm leading-relaxed text-sand-500">{v.description}</p></div>))}
          </div>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-main">
          <SectionHeader eyebrow="The team" title="Who we are" className="mb-12" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM.map((member) => (<div key={member.name} className="space-y-3"><div className="w-16 h-16 bg-sand-200 flex items-center justify-center"><span className="font-serif text-xl text-sand-500">{member.name.charAt(0)}</span></div><div><h3 className="font-serif text-lg font-light text-charcoal">{member.name}</h3><p className="font-sans text-xs tracking-wider uppercase text-forest-600 mt-0.5">{member.role}</p></div><p className="font-sans text-sm leading-relaxed text-sand-500">{member.bio}</p></div>))}
          </div>
        </div>
      </section>
      <section className="section-padding bg-charcoal text-center">
        <div className="container-main space-y-6">
          <h2 className="font-serif font-light text-cream text-3xl md:text-4xl">Are you a maker?</h2>
          <p className="font-sans text-sand-300 max-w-xl mx-auto">If you produce exceptional furniture and want to reach an international clientele, we'd love to meet you.</p>
          <Link href="/contact"><Button className="bg-cream text-charcoal hover:bg-sand-100 mt-4">List my studio</Button></Link>
        </div>
      </section>
    </div>
  );
}
