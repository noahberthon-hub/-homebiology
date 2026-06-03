"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import MobileMenu from "./MobileMenu";

const NAV_LINKS = [
  { href: "/catalog", label: "Makers" },
  { href: "/about",   label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isHome = pathname === "/";
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, []);
  return (
    <>
      <header className={cn("fixed top-0 left-0 right-0 z-50 transition-all duration-300", isHome && !scrolled ? "bg-transparent" : "bg-cream/95 backdrop-blur-sm border-b border-sand-200")}>
        <div className="container-main flex items-center justify-between h-16 md:h-20">
          <Link href="/" className={cn("font-serif text-xl md:text-2xl font-light tracking-wide transition-colors", isHome && !scrolled ? "text-cream" : "text-charcoal")}>Home<span className="font-medium">Biology</span></Link>
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className={cn("font-sans text-sm tracking-widest uppercase transition-colors link-underline", isHome && !scrolled ? "text-cream/80 hover:text-cream" : "text-sand-600 hover:text-charcoal", pathname === link.href && "text-charcoal font-medium")}>{link.label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/contact" className={cn("hidden md:inline-flex items-center font-sans text-xs tracking-widest uppercase px-5 py-2.5 border transition-all duration-200", isHome && !scrolled ? "border-cream/50 text-cream hover:bg-cream hover:text-charcoal" : "border-charcoal text-charcoal hover:bg-charcoal hover:text-cream")}>List my studio</Link>
            <button onClick={() => setMenuOpen(true)} className={cn("md:hidden p-2 transition-colors", isHome && !scrolled ? "text-cream" : "text-charcoal")} aria-label="Open menu">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg>
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} links={NAV_LINKS} />
    </>
  );
}
