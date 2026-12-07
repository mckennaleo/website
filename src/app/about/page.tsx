"use client";

import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <div className="px-gutter pt-8 md:pt-16 pb-24">
      <div className="grid md:grid-cols-5 gap-[4vw] items-start">
        <div className="relative md:col-span-2 aspect-[3/4] overflow-hidden bg-band md:sticky md:top-24">
          <Image
            src="/media/about-243.jpg"
            alt="Léo McKenna"
            fill
            priority
            unoptimized
            sizes="(min-width: 768px) 37vw, 74vw"
            className="object-cover object-[50%_20%]"
          />
        </div>

        <div className="md:col-span-3 max-w-[46rem]">
          <h1 className="label text-3xl mb-10">{t.bio.title}</h1>
          <div className="space-y-6 text-[clamp(1.15rem,1.6vw,1.5rem)] leading-[1.3] tracking-[-0.01em]">
            {t.bio.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="mt-12 flex gap-8">
            <Link href="/repertoire" className="label text-2xl underline underline-offset-4 decoration-1 hover:opacity-60">
              {t.nav.repertoire}
            </Link>
            <Link href="/contact" className="label text-2xl underline underline-offset-4 decoration-1 hover:opacity-60">
              {t.nav.contact}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
