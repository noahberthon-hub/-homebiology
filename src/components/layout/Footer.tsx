import Link from "next/link";
export default function Footer() {
  return (
    <footer className="bg-charcoal text-sand-400">
      <div className="container-main py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          <div className="space-y-4">
            <p className="font-serif text-2xl font-light text-cream">Home<span className="font-medium">Biology</span></p>
            <p className="font-sans text-sm leading-relaxed text-sand-400 max-w-xs">Connecting the world's finest artisans with those who seek the exceptional.</p>
          </div>
          <div className="space-y-4">
            <p className="font-sans text-xs tracking-widest uppercase text-sand-500">Navigation</p>
            <nav className="flex flex-col gap-3">
              {[{href:"/catalog",label:"Maker catalogue"},{href:"/about",label:"About HomeBiology"},{href:"/contact",label:"Contact us"},{href:"/contact",label:"List my studio"}].map((link) => (
                <Link key={link.label} href={link.href} className="font-sans text-sm text-sand-400 hover:text-cream transition-colors">{link.label}</Link>
              ))}
            </nav>
          </div>
          <div className="space-y-4">
            <p className="font-sans text-xs tracking-widest uppercase text-sand-500">Present in</p>
            <div className="flex flex-wrap gap-2">
              {[{code:"no",name:"Norway"},{code:"it",name:"Italy"},{code:"jp",name:"Japan"},{code:"co",name:"Colombia"},{code:"ma",name:"Morocco"},{code:"za",name:"South Africa"},{code:"lt",name:"Lithuania"},{code:"mx",name:"Mexico"},{code:"pt",name:"Portugal"},{code:"th",name:"Thailand"}].map((c) => (
                <img key={c.code} src={`https://flagcdn.com/${c.code}.svg`} alt={c.name} title={c.name} className="w-6 h-4 object-cover rounded-sm opacity-60 hover:opacity-100 transition-opacity" />
              ))}
            </div>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-sand-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-sand-600">© {new Date().getFullYear()} HomeBiology. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/contact" className="font-sans text-xs text-sand-600 hover:text-sand-400 transition-colors">Legal notice</Link>
            <Link href="/contact" className="font-sans text-xs text-sand-600 hover:text-sand-400 transition-colors">Privacy policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
