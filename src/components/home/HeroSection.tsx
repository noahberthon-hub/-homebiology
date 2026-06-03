import Link from "next/link";
import Button from "@/components/ui/Button";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1920&q=85')" }} />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/40 to-charcoal/20" />
      <div className="relative z-10 container-main text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-sand-300 animate-fade-in">The world's finest artisan furniture selection</p>
          <h1 className="font-serif font-light text-cream leading-tight" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
            Exceptional furniture<br /><span className="italic">from the ends of the earth</span>
          </h1>
          <p className="font-sans text-lg text-sand-200 max-w-2xl mx-auto leading-relaxed">
            HomeBiology connects individuals and professionals with the world's finest artisan manufacturers — extraordinary creators still unknown to the wider public.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="/catalog"><Button variant="primary" size="lg" className="bg-cream text-charcoal hover:bg-sand-100">Discover Makers</Button></Link>
            <Link href="/about"><Button variant="ghost" size="lg" className="text-cream border border-cream/40 hover:bg-cream/10">Our Mission</Button></Link>
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cream/60">
        <span className="font-sans text-xs tracking-widest uppercase">Scroll</span>
        <svg className="w-4 h-4 animate-bounce" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
      </div>
    </section>
  );
}
