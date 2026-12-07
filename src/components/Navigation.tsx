"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

// Quinn-style header: small bold name on the left, plain text links on the right.
// It stays pinned to the top on every page. On the home page it starts transparent with white
// text over the hero photo and turns solid once the hero has scrolled away.
export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();
  const pathname = usePathname();

  const onHome = pathname === "/";
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    if (!onHome) return;
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight - 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onHome]);

  // Scrolling closes the open mobile menu on every page. A small threshold keeps a
  // tiny accidental nudge from closing it.
  useEffect(() => {
    if (!isOpen) return;
    const startY = window.scrollY;
    const onScroll = () => {
      if (Math.abs(window.scrollY - startY) > 10) setIsOpen(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isOpen]);

  const overHero = onHome && !pastHero;

  const navLinks = [
    { href: "/about", label: t.nav.about },
    { href: "/repertoire", label: t.nav.repertoire },
    { href: "/recordings", label: t.nav.recordings },
    { href: "/schedule", label: t.nav.schedule },
    { href: "/contact", label: t.nav.contact },
  ];

  const tone = overHero ? "text-white" : "text-accent";
  const position = onHome ? "fixed inset-x-0 top-0" : "sticky top-0";
  const surface = overHero ? "bg-transparent" : "bg-paper/95 backdrop-blur";

  return (
    <header className={`${position} ${surface} ${tone} z-30 transition-colors duration-300`}>
      <div className="px-gutter py-5 flex items-baseline justify-between gap-6">
        <Link href="/" className="font-display font-bold uppercase tracking-[0.04em] text-[13px]">
          Léo McKenna
        </Link>

        <nav className="hidden md:flex items-baseline gap-6 text-[17px]">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`transition-opacity hover:opacity-60 ${pathname === l.href ? "underline underline-offset-4 decoration-1" : ""}`}
            >
              {l.label}
            </Link>
          ))}
          <span className="flex gap-2 text-[13px] ml-2">
            {(["en", "fr"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`uppercase transition-opacity ${lang === l ? "opacity-100" : "opacity-40 hover:opacity-80"}`}
              >
                {l}
              </button>
            ))}
          </span>
        </nav>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-[17px]"
          aria-expanded={isOpen}
        >
          {isOpen ? "Close" : "Menu"}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden px-gutter pb-6 flex flex-col gap-3 text-2xl bg-inherit">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setIsOpen(false)}>
              {l.label}
            </Link>
          ))}
          <span className="flex gap-4 text-base mt-2">
            {(["en", "fr"] as const).map((l) => (
              <button key={l} onClick={() => setLang(l)} className={`uppercase ${lang === l ? "" : "opacity-40"}`}>
                {l}
              </button>
            ))}
          </span>
        </div>
      )}
    </header>
  );
}
