"use client";

import { useLanguage } from "@/contexts/LanguageContext";

type Item = { readonly composer: string; readonly work: string; readonly roles: string };

// Same grid and type sizes as the About page: italic label on the left (2 of 5 columns),
// the list in body-size text on the right.
function RepertoireList({ title, items }: { title: string; items: readonly Item[] }) {
  return (
    <section className="grid md:grid-cols-5 gap-[4vw] py-12 md:py-16">
      <h2 className="md:col-span-2 label text-2xl">{title}</h2>
      <ul className="md:col-span-3 max-w-[46rem]">
        {items.map((item, i) => (
          <li key={i} className="grid grid-cols-[1fr_auto] gap-6 py-3 items-baseline border-b border-accent/10 last:border-0">
            <span className="text-[clamp(1.15rem,1.6vw,1.5rem)] leading-[1.3] tracking-[-0.01em]">
              <span className="italic">{item.work}</span><span className="opacity-60">, {item.composer}</span>
            </span>
            <span className="text-[15px] text-right">{item.roles}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function RepertoirePage() {
  const { t } = useLanguage();
  const r = t.repertoire;

  return (
    <div className="px-gutter pt-8 md:pt-16 pb-24">
      <h1 className="label text-3xl">{r.title}</h1>
      <p className="text-[15px] opacity-60 mt-2">{r.mockNote}</p>

      <RepertoireList title={r.opera} items={r.operaItems} />
      <div className="h-px bg-accent/20" />
      <RepertoireList title={r.concert} items={r.concertItems} />
    </div>
  );
}
