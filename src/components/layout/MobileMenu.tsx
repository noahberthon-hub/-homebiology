"use client";

import Link from "next/link";
import { useEffect } from "react";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  links: { href: string; label: string }[];
}

export default function MobileMenu({ open, onClose, links }: MobileMenuProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      {/* Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-50 bg-charcoal/50 transition-opacity duration-300",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={cn(
          "fixed top-0 right-0 bottom-0 z-50 w-72 bg-cream flex flex-col transition-transform duration-300",
          open ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between p-6 border-b border-sand-200">
          <span className="font-serif text-xl font-light">
            Home<span className="font-medium">Biology</span>
          </span>
          <button onClick={onClose} aria-label="Fermer" className="p-2 text-sand-500 hover:text-charcoal">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="flex flex-col p-6 gap-6 flex-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="font-sans text-sm tracking-widest uppercase text-sand-600 hover:text-charcoal transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="p-6 border-t border-sand-200">
          <Link
            href="/contact"
            onClick={onClose}
            className="block w-full text-center font-sans text-xs tracking-widest uppercase px-5 py-3 border border-charcoal text-charcoal hover:bg-charcoal hover:text-cream transition-all duration-200"
          >
            Référencer mon atelier
          </Link>
        </div>
      </div>
    </>
  );
}
