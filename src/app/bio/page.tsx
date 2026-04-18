"use client";

import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";

export default function BioPage() {
  const { t } = useLanguage();

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <Link href="/" className="text-gray-500 hover:text-navy text-xs tracking-widest uppercase transition mb-10 inline-block">
        ← {t.nav.home}
      </Link>

      <div className="grid md:grid-cols-3 gap-12">
        {/* Portrait */}
        <div className="md:col-span-1">
          <div className="relative aspect-[3/4] overflow-hidden mb-4">
            <Image
              src="/media/LEO - 22.jpg"
              alt="Léo McKenna"
              fill
              className="object-cover object-top"
            />
          </div>
          <p className="font-serif text-xl font-bold text-navy">Léo McKenna</p>
          <p className="text-gold text-xs tracking-widest uppercase mt-1">Basso Cantante</p>
          <div className="mt-4 text-sm text-gray-500 space-y-1">
            <p>Canada · France</p>
            <p>Paris, France</p>
          </div>
        </div>

        {/* Bio text */}
        <div className="md:col-span-2">
          <h1 className="font-serif text-4xl font-bold text-navy mb-8">{t.bio.title}</h1>
          <div className="space-y-6 text-gray-700 leading-relaxed">
            {t.bio.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="mt-10 flex gap-4 flex-wrap">
            <Link
              href="/portfolio"
              className="px-5 py-2.5 bg-navy text-white text-xs tracking-widest uppercase hover:bg-navy-light transition"
            >
              {t.nav.resume}
            </Link>
            <Link
              href="/contact"
              className="px-5 py-2.5 border border-navy text-navy text-xs tracking-widest uppercase hover:bg-navy hover:text-white transition"
            >
              {t.nav.contact}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
