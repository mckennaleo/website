"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import { recordings, youtubeChannel } from "@/lib/recordings";

// All of Léo's YouTube videos, newest first.
export default function RecordingsPage() {
  const { t } = useLanguage();
  const r = t.recordingsPage;

  return (
    <div className="bg-band px-gutter pt-8 md:pt-16 pb-24">
      <h1 className="label text-3xl mb-12">{r.title}</h1>

      <ul className="grid md:grid-cols-2 gap-x-[2vw] gap-y-12">
        {recordings.map((v) => (
          <li key={v.id}>
            <YouTubeEmbed id={v.id} title={`${v.piece} — ${v.composer}`} />
            <p className="mt-4 text-[clamp(1.15rem,1.6vw,1.5rem)] leading-[1.3] tracking-[-0.01em]">
              <span className="italic">{v.piece}</span>
              <span className="opacity-60">, {v.composer}</span>
            </p>
            {v.work && <p className="text-[15px] mt-1">{v.work}</p>}
          </li>
        ))}
      </ul>

      <a
        href={youtubeChannel}
        target="_blank"
        rel="noopener noreferrer"
        className="label text-2xl mt-16 inline-block underline underline-offset-4 decoration-1 hover:opacity-60"
      >
        {r.channelLink} ↗
      </a>
    </div>
  );
}
