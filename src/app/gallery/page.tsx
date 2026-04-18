"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

const photos = [
  "LEO - 21.jpg",
  "LEO - 22.jpg",
  "LEO - 23.jpg",
  "LEO - 24.jpg",
  "LEO - 25.jpg",
  "LEO - 26.jpg",
  "LEO - 27.jpg",
  "LEO - 28.jpg",
  "LEO - 29.jpg",
  "LEO - 210.jpg",
  "LEO - 211.jpg",
  "LEO - 212.jpg",
  "LEO - 213.jpg",
  "LEO - 214.jpg",
  "LEO - 215.jpg",
  "LEO - 216.jpg",
  "LEO - 217.jpg",
  "LEO - 218.jpg",
  "LEO - 219.jpg",
  "LEO - 220.jpg",
  "LEO - 221.jpg",
  "LEO - 222.jpg",
  "LEO - 223.jpg",
];

export default function GalleryPage() {
  const { t } = useLanguage();
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <Link href="/" className="text-gray-500 hover:text-navy text-xs tracking-widest uppercase transition mb-10 inline-block">
        ← {t.nav.home}
      </Link>

      <h1 className="font-serif text-4xl font-bold text-navy mb-10">{t.gallery.title}</h1>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {photos.map((photo) => (
          <button
            key={photo}
            onClick={() => setLightbox(photo)}
            className="relative aspect-square overflow-hidden group bg-gray-100"
          >
            <Image
              src={`/media/${photo}`}
              alt="Léo McKenna"
              fill
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 text-white text-3xl leading-none"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            ×
          </button>
          <div className="relative max-w-3xl max-h-[90vh] w-full h-full">
            <Image
              src={`/media/${lightbox}`}
              alt="Léo McKenna"
              fill
              className="object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </div>
  );
}
