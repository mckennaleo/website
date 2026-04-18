"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";

export default function EventsPage() {
  const { t } = useLanguage();

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <Link href="/" className="text-gray-500 hover:text-navy text-xs tracking-widest uppercase transition mb-10 inline-block">
        ← {t.nav.home}
      </Link>

      <h1 className="font-serif text-4xl font-bold text-navy mb-10">{t.events.title}</h1>

      <div className="py-16 text-center border border-dashed border-gray-300">
        <p className="text-gray-500 mb-6">{t.events.noEvents}</p>
        <p className="text-gray-500 text-sm mb-4">{t.events.contact}</p>
        <Link
          href="/contact"
          className="inline-block px-6 py-3 bg-navy text-white text-xs tracking-widest uppercase hover:bg-navy-light transition"
        >
          {t.events.contactLink}
        </Link>
      </div>
    </div>
  );
}
