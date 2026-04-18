"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-14">
      <h2 className="font-serif text-2xl font-bold text-navy mb-6 pb-3 border-b-2 border-gold">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function ResumePage() {
  const { t } = useLanguage();
  const r = t.resume;

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <Link href="/" className="text-gray-500 hover:text-navy text-xs tracking-widest uppercase transition mb-10 inline-block">
        ← {t.nav.home}
      </Link>

      <div className="mb-12">
        <h1 className="font-serif text-4xl font-bold text-navy">{r.title}</h1>
        <p className="text-gold text-xs tracking-widest uppercase mt-2">Léo McKenna · Basso Cantante</p>
      </div>

      {/* Education */}
      <Section title={r.education}>
        <div className="space-y-0">
          {r.educationItems.map((item, i) => (
            <div key={i} className="flex gap-6 py-3 border-b border-gray-100 last:border-0">
              <span className="text-gold text-sm font-semibold min-w-[90px] shrink-0">{item.year}</span>
              <span className="text-gray-700 text-sm leading-relaxed">{item.detail}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Soloist */}
      <Section title={r.soloistExperience}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left">
                <th className="text-xs tracking-widest uppercase text-gray-400 font-normal pb-3 pr-4 whitespace-nowrap">{r.tableHeaders.year}</th>
                <th className="text-xs tracking-widest uppercase text-gray-400 font-normal pb-3 pr-4">{r.tableHeaders.role}</th>
                <th className="text-xs tracking-widest uppercase text-gray-400 font-normal pb-3 pr-4">{r.tableHeaders.work}</th>
                <th className="text-xs tracking-widest uppercase text-gray-400 font-normal pb-3 pr-4">{r.tableHeaders.company}</th>
                <th className="text-xs tracking-widest uppercase text-gray-400 font-normal pb-3">{r.tableHeaders.location}</th>
              </tr>
            </thead>
            <tbody>
              {r.soloistItems.map((item, i) => (
                <tr key={i} className="border-t border-gray-100 hover:bg-navy-50 transition">
                  <td className="py-2.5 pr-4 text-gold font-semibold whitespace-nowrap">{item.year}</td>
                  <td className="py-2.5 pr-4 text-navy font-medium">{item.role}</td>
                  <td className="py-2.5 pr-4 italic text-gray-800">{item.work}</td>
                  <td className="py-2.5 pr-4 text-gray-600">{item.company}</td>
                  <td className="py-2.5 text-gray-500 whitespace-nowrap">{item.location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Choral */}
      <Section title={r.choralExperience}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left">
                <th className="text-xs tracking-widest uppercase text-gray-400 font-normal pb-3 pr-4 whitespace-nowrap">{r.choralHeaders.years}</th>
                <th className="text-xs tracking-widest uppercase text-gray-400 font-normal pb-3 pr-4">{r.choralHeaders.role}</th>
                <th className="text-xs tracking-widest uppercase text-gray-400 font-normal pb-3 pr-4">{r.choralHeaders.organization}</th>
                <th className="text-xs tracking-widest uppercase text-gray-400 font-normal pb-3">{r.choralHeaders.location}</th>
              </tr>
            </thead>
            <tbody>
              {r.choralItems.map((item, i) => (
                <tr key={i} className="border-t border-gray-100 hover:bg-navy-50 transition">
                  <td className="py-2.5 pr-4 text-gold font-semibold whitespace-nowrap">{item.years}</td>
                  <td className="py-2.5 pr-4 text-navy font-medium">{item.role}</td>
                  <td className="py-2.5 pr-4 text-gray-700">{item.organization}</td>
                  <td className="py-2.5 text-gray-500 whitespace-nowrap">{item.location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <div className="mt-4 p-6 bg-navy-50 border border-gray-200">
        <p className="text-gray-600 text-sm">
          {t.contact.bookingNote}{" "}
          <Link href="/contact" className="text-navy font-semibold hover:text-gold transition">
            {t.nav.contact}
          </Link>
        </p>
      </div>
    </div>
  );
}
