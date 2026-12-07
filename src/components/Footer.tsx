"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";

// Quinn-style footer: the name large, the email in italic underneath, a quiet row of links.
export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-paper text-accent px-gutter pt-24 pb-8">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10">
        <div>
          <p className="font-display font-bold uppercase tracking-[-0.02em] text-4xl md:text-5xl leading-none">
            Léo McKenna
          </p>
          <a href="mailto:mckenna.leo@gmail.com" className="label text-2xl md:text-3xl hover:opacity-60 transition-opacity">
            mckenna.leo@gmail.com
          </a>
          <a href="tel:+33688715867" className="label block text-2xl md:text-3xl hover:opacity-60 transition-opacity">
            +33 6 88 71 58 67
          </a>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
          <li><Link href="/about" className="hover:opacity-60">{t.nav.about}</Link></li>
          <li><Link href="/repertoire" className="hover:opacity-60">{t.nav.repertoire}</Link></li>
          <li><Link href="/recordings" className="hover:opacity-60">{t.nav.recordings}</Link></li>
          <li><Link href="/schedule" className="hover:opacity-60">{t.nav.schedule}</Link></li>
          <li><Link href="/contact" className="hover:opacity-60">{t.nav.contact}</Link></li>        </ul>
      </div>
      <p className="mt-16 text-xs opacity-60">© {year} Léo McKenna. {t.footer.rights}</p>
    </footer>
  );
}
