"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { base, other, ui, TG, type Lang } from "@/lib/i18n";

export function SiteHeader({ lang, alt }: { lang: Lang; alt: string }) {
  const t = ui[lang];
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = [
    { label: t.navWork, href: `${base(lang)}/#work` },
    { label: t.navPricing, href: `${base(lang)}/pricing/` },
    { label: t.navStudio, href: `${base(lang)}/#about` },
    { label: t.navContact, href: `${base(lang)}/#contact` },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[rgba(253,253,253,0.86)] backdrop-blur-md">
      <div className="page-wrap flex h-[64px] items-center justify-between gap-4">
        <Link href={`${base(lang)}/`} className="text-16 font-semibold tracking-tight">
          MELNI&nbsp;APPS
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="text-15 text-[#4b4d52] transition-colors hover:text-black">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="flex overflow-hidden rounded-full border border-[var(--border)] text-13">
            <Link
              href={lang === "en" ? "#" : alt}
              data-langset="en"
              aria-current={lang === "en" ? "page" : undefined}
              className={`px-3 py-1.5 ${lang === "en" ? "bg-[#27292d] text-white" : "text-[#737577] hover:text-black"}`}
            >
              EN
            </Link>
            <Link
              href={lang === "ru" ? "#" : alt}
              data-langset="ru"
              aria-current={lang === "ru" ? "page" : undefined}
              className={`px-3 py-1.5 ${lang === "ru" ? "bg-[#27292d] text-white" : "text-[#737577] hover:text-black"}`}
            >
              RU
            </Link>
          </div>
          <a
            href={TG}
            target="_blank"
            rel="noopener"
            className="lime-control hidden h-[38px] items-center justify-center rounded-[10px] px-[18px] text-15 font-medium md:flex"
          >
            {t.tgCta}
          </a>
          <button
            onClick={() => setOpen(!open)}
            aria-label={t.navMenu}
            aria-expanded={open}
            className="ghost-control flex h-[38px] w-[38px] items-center justify-center rounded-[10px] md:hidden"
          >
            {open ? (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
            ) : (
              <svg width="18" height="12" viewBox="0 0 18 12" fill="none"><path d="M1 1h16M1 6h16M1 11h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
            )}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-[var(--border)] bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-[10px] px-3 py-3 text-18 font-medium hover:bg-[var(--muted)]"
              >
                {l.label}
              </a>
            ))}
            <a
              href={TG}
              target="_blank"
              rel="noopener"
              className="lime-control mt-2 flex h-[48px] items-center justify-center rounded-[10px] text-16 font-medium"
            >
              {t.tgCta}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
