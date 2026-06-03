import Link from "next/link";
import Button from "@/components/ui/Button";
export default function CTASection() {
  return (
    <section className="relative py-28 md:py-36 overflow-hidden bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1920&q=85')" }}>
      <div className="absolute inset-0 bg-charcoal/75" />
      <div className="relative z-10 container-main text-center space-y-8">
        <p className="font-sans text-xs tracking-[0.3em] uppercase text-sand-400">Join the community</p>
        <h2 className="font-serif font-light text-cream" style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}>
          Your next piece of furniture<br /><span className="italic">is somewhere in the world</span>
        </h2>
        <p className="font-sans text-lg text-sand-300 max-w-xl mx-auto">Hundreds of exceptional artisans are waiting for your project.</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link href="/catalog"><Button size="lg" className="bg-cream text-charcoal hover:bg-sand-100">Explore the catalogue</Button></Link>
          <Link href="/contact"><Button variant="outline" size="lg" className="border-cream/50 text-cream hover:bg-cream/10 hover:text-cream">List my studio</Button></Link>
        </div>
      </div>
    </section>
  );
}
