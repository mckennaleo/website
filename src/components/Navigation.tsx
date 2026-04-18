"use client";

import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();

  const navLinks = [
    { href: "/bio", label: t.nav.bio },
    { href: "/portfolio", label: t.nav.resume },
    { href: "/gallery", label: t.nav.gallery },
    { href: "/events", label: t.nav.events },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <nav className="bg-navy text-white">
      <div className="max-w-5xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="font-serif text-xl tracking-wide text-white hover:text-gold-light transition">
            Léo McKenna
          </Link>

          <div className="flex items-center gap-6">
            {/* Desktop links */}
            <div className="hidden md:flex gap-6 text-sm tracking-wide">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-gray-300 hover:text-white transition uppercase text-xs tracking-widest"
                >
                  {l.label}
                </Link>
              ))}
            </div>

            {/* Language toggle */}
            <div className="flex text-xs tracking-widest border border-gray-600 rounded overflow-hidden">
              <button
                onClick={() => setLang('en')}
                className={`px-2 py-1 transition ${lang === 'en' ? 'bg-gold text-white' : 'text-gray-400 hover:text-white'}`}
              >
                EN
              </button>
              <button
                onClick={() => setLang('fr')}
                className={`px-2 py-1 transition ${lang === 'fr' ? 'bg-gold text-white' : 'text-gray-400 hover:text-white'}`}
              >
                FR
              </button>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-1 text-gray-300 hover:text-white"
              aria-label="Toggle menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                }
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-2 flex flex-col gap-4 border-t border-gray-700 pt-4">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setIsOpen(false)}
                className="text-gray-300 hover:text-white transition uppercase text-xs tracking-widest"
              >
                {l.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
