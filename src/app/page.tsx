"use client";

import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import { recordings } from "@/lib/recordings";

export default function Home() {
  const { t } = useLanguage();
  const upcoming = t.schedule.items.slice(0, 3);

  return (
    <div>
      {/* Hero: full-bleed portrait, name in heavy grotesk spanning the width (Hana Yamada style). */}
      <section className="relative h-[100svh] min-h-[560px] overflow-hidden bg-ink text-white">
        <Image
          src="/media/hero-a.jpg"
          alt="Léo McKenna"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_20%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20" />
        {/* Label and name share one shrink-to-fit block, so "Basso cantante" starts at the L. */}
        <div className="absolute inset-x-0 bottom-0 flex justify-center">
          <div className="w-fit">
            <p className="label text-[28px] md:text-[32px] mb-[3px] pl-[0.8vw]">{t.home.voiceType}</p>
            <h1 className="font-display font-bold whitespace-nowrap leading-[0.9] tracking-[-0.05em] text-[16.9vw] translate-y-[0.08em]">
              Léo McKenna
            </h1>
          </div>
        </div>
      </section>

      {/* Intro: italic label left, large statement right. */}
      <section className="px-gutter py-28 md:py-36 grid md:grid-cols-[1fr_2fr] gap-8">
        <p className="label text-2xl">{t.home.voiceType}</p>
        <div>
          <p className="text-[clamp(1.4rem,2.2vw,2rem)] leading-[1.2] tracking-[-0.01em] max-w-[34ch]">
            {t.home.intro}
          </p>
          <div className="mt-8 flex flex-col items-start gap-2">
            <Link href="/about" className="label text-2xl underline underline-offset-4 decoration-1 hover:opacity-60">
              {t.home.aboutLink}
            </Link>
            <Link href="/repertoire" className="label text-2xl underline underline-offset-4 decoration-1 hover:opacity-60">
              {t.nav.repertoire}
            </Link>
          </div>
        </div>
      </section>

      {/* Recordings on the secondary background. */}
      <section className="bg-band px-gutter py-24 md:py-32">
        <p className="label text-2xl mb-12">{t.home.recordings}</p>
        <div className="grid md:grid-cols-2 gap-10 md:gap-[2vw]">
          {recordings.slice(0, 2).map((v) => (
            <div key={v.id}>
              <YouTubeEmbed id={v.id} title={`${v.piece} — ${v.composer}`} />
              <p className="mt-4 text-[clamp(1.15rem,1.6vw,1.5rem)] leading-[1.3] tracking-[-0.01em]">
                <span className="italic">{v.piece}</span>
                <span className="opacity-60">, {v.composer}</span>
              </p>
              {v.work && <p className="text-[15px] mt-1">{v.work}</p>}
            </div>
          ))}
        </div>
        <Link href="/recordings" className="label text-2xl mt-10 inline-block underline underline-offset-4 decoration-1 hover:opacity-60">
          {t.home.allRecordings}
        </Link>
      </section>

      {/* Upcoming: the next three dates, Quinn client-list style. */}
      <section className="px-gutter py-24 md:py-32 grid md:grid-cols-[1fr_2fr] gap-8">
        <p className="label text-2xl">{t.home.upcoming}</p>
        <div>
          <ul>
            {upcoming.map((e) => (
              <li key={e.date + e.work} className="grid grid-cols-[8rem_1fr] md:grid-cols-[10rem_1fr] gap-6 py-4 items-baseline">
                <span className="text-[15px] leading-tight">
                  {e.date}
                  {e.time && <><br />{e.time}</>}
                </span>
                <span>
                  <span className="block text-[clamp(1.4rem,2.6vw,2.4rem)] leading-[1.1] tracking-[-0.02em]">
                    {e.work}
                    {e.role && <span className="opacity-60">, {e.role}</span>}
                  </span>
                  <span className="label block text-lg mt-1">{e.ensemble || e.venue}</span>
                </span>
              </li>
            ))}
          </ul>
          <Link href="/schedule" className="label text-2xl mt-8 inline-block underline underline-offset-4 decoration-1 hover:opacity-60">
            {t.home.fullSchedule}
          </Link>
        </div>
      </section>
    </div>
  );
}
