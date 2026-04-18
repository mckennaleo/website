"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <p className="font-serif text-lg text-white mb-1">Léo McKenna</p>
            <p className="text-gold text-xs tracking-widest uppercase mb-4">Basso Cantante</p>
            <p className="text-gray-400 text-sm">Paris, France</p>
          </div>

          <div>
            <h3 className="text-xs tracking-widest uppercase text-gray-400 mb-4">{t.footer.quickLinks}</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/" className="hover:text-white transition">{t.nav.home}</Link></li>
              <li><Link href="/bio" className="hover:text-white transition">{t.nav.bio}</Link></li>
              <li><Link href="/portfolio" className="hover:text-white transition">{t.nav.resume}</Link></li>
              <li><Link href="/gallery" className="hover:text-white transition">{t.nav.gallery}</Link></li>
              <li><Link href="/events" className="hover:text-white transition">{t.nav.events}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs tracking-widest uppercase text-gray-400 mb-4">{t.footer.contactTitle}</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href="mailto:mckenna.leo@gmail.com" className="hover:text-white transition">
                  mckenna.leo@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+33688715867" className="hover:text-white transition">
                  +33 06 88 71 58 67
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-gray-500 text-xs text-center">
          © {year} Léo McKenna. {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}
