"use client";

import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Home() {
  const { t } = useLanguage();

  return (
    <div>
      {/* Hero */}
      <section className="bg-navy text-white">
        <div className="max-w-5xl mx-auto px-6 py-20 md:py-32 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gold text-xs tracking-widest uppercase mb-4">{t.home.voiceType}</p>
            <h1 className="font-serif text-6xl md:text-7xl font-bold leading-none mb-6">
              Léo<br />McKenna
            </h1>
            <p className="text-gray-300 text-lg max-w-md mb-10 leading-relaxed">
              {t.home.tagline}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/bio"
                className="px-6 py-3 bg-gold hover:bg-gold-light text-white text-sm tracking-wide transition"
              >
                {t.home.readBio}
              </Link>
              <Link
                href="/portfolio"
                className="px-6 py-3 border border-gray-500 text-gray-300 hover:border-white hover:text-white text-sm tracking-wide transition"
              >
                {t.home.viewResume}
              </Link>
            </div>
          </div>

          <div className="relative aspect-[3/4] max-h-[520px] overflow-hidden">
            <Image
              src="/media/LEO - 21.jpg"
              alt="Léo McKenna"
              fill
              className="object-cover object-top"
              priority
            />
          </div>
        </div>
      </section>

      {/* Quick links strip */}
      <section className="bg-navy-light border-t border-gray-700">
        <div className="max-w-5xl mx-auto px-6 py-6 flex flex-wrap justify-center gap-8">
          <Link href="/events" className="text-gray-300 hover:text-gold text-xs tracking-widest uppercase transition">
            {t.home.upcomingEvents}
          </Link>
          <Link href="/gallery" className="text-gray-300 hover:text-gold text-xs tracking-widest uppercase transition">
            {t.nav.gallery}
          </Link>
          <Link href="/contact" className="text-gray-300 hover:text-gold text-xs tracking-widest uppercase transition">
            {t.home.getInTouch}
          </Link>
        </div>
      </section>

      {/* Featured videos */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <h2 className="font-serif text-3xl font-bold mb-10 text-navy">{t.home.featuredPerformances}</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {[1, 2].map((i) => (
            <div key={i} className="bg-gray-100 aspect-video flex items-center justify-center border border-gray-200">
              <p className="text-gray-400 text-sm">{t.home.performanceVideoLabel} — {t.home.comingSoon}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
