"use client";

import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";

// Layout after Benjamin Righetti's site, in daylight colours: a round photo in a column taking
// 25% of the width, and the list of dates beside it. Each entry leads with the work and role,
// then the ensemble, then venue and conductor: the order casting directors scan in.
export default function SchedulePage() {
  const { t } = useLanguage();
  const s = t.schedule;

  return (
    <div className="min-h-screen px-gutter pt-16 pb-24">
      <div className="grid md:grid-cols-4 gap-[3vw]">
        {/* Photo column, 25% of the page */}
        <div className="self-start">
          <h1 className="label text-3xl mb-10">{s.title}</h1>
          <div className="relative aspect-square rounded-full overflow-hidden max-w-[22rem] bg-band">
            <Image
              src="/media/schedule-concert.jpg"
              alt="Léo McKenna"
              fill
              priority
              unoptimized
              className="object-cover"
            />
          </div>
        </div>

        {/* Dates */}
        <ul className="md:col-span-3 border-t border-accent/15">
          {s.items.map((e) => (
            <li
              key={e.date + e.work}
              className="grid grid-cols-[8rem_1fr] md:grid-cols-[11rem_1fr] gap-6 py-8 border-b border-accent/15 items-baseline"
            >
              <p className="text-[15px] leading-snug">
                {e.date}
                {e.time && <><br />{e.time}</>}
              </p>
              <div>
                {/* 1. Work and role  2. Ensemble or company  3. Venue, city and conductor */}
                <p className="text-[clamp(1.15rem,1.6vw,1.5rem)] leading-[1.3] tracking-[-0.01em]">
                  {e.work}
                  {e.role && <span className="opacity-60">, {e.role}</span>}
                </p>
                {e.ensemble && <p className="label text-lg mt-1">{e.ensemble}</p>}
                <p className="text-[15px] mt-2">
                  {e.venue}
                  {e.conductor && <span className="opacity-60"> · {s.conductor}: {e.conductor}</span>}
                </p>
                <a href="#" className="inline-block mt-4 text-[15px] underline underline-offset-4 decoration-1 hover:opacity-60">
                  {`${s.more} →`}
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
