import Link from "next/link";
import { asset } from "@/lib/base-path";
import { base, ui, type Lang } from "@/lib/i18n";
import { tie } from "@/lib/tie";
import { cases } from "@/content/cases";
import { projects } from "@/content/projects";
import { ContactSection, SiteFooter } from "@/components/site-footer";

export function CasePage({ lang, slug }: { lang: Lang; slug: string }) {
  const t = ui[lang];
  const page = cases[lang][slug];
  const idx = projects.findIndex((p) => p.slug === slug);
  const next = projects[(idx + 1) % projects.length];
  const nextSide = next[lang];

  return (
    <>
      <article className="page-wrap py-10 md:py-16">
        <p className="section-num">{page.eyebrow}</p>
        <h1 className="mt-3 max-w-[820px] text-48 font-medium max-md:text-28 max-md:leading-[36px]">
          {tie(page.title)}
        </h1>
        {page.lede && (
          <p className="mt-4 max-w-[640px] text-18 leading-[28px] text-[var(--muted-foreground)] max-md:text-16">
            {tie(page.lede)}
          </p>
        )}

        {page.facts.length > 0 && (
          <dl className="card mt-8 grid gap-4 p-6 sm:grid-cols-2 lg:grid-cols-4 md:p-8">
            {page.facts.map(([dt, dd]) => (
              <div key={dt}>
                <dt className="section-num">{dt}</dt>
                <dd className="mt-1.5 text-15 font-medium">{dd}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className={`mt-8 grid gap-5 ${page.imgs.length > 1 ? "md:grid-cols-2" : ""}`}>
          {page.imgs.map(([src, alt]) => (
            <div key={src} className="card overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(src)} alt={alt} loading="lazy" className="w-full object-cover" />
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-12 md:mt-16 md:gap-16">
          {page.blocks.map((b, i) => (
            <section key={i} className="grid gap-4 md:grid-cols-[240px_1fr] md:gap-10">
              <h2 className="text-24 font-medium">{b.h}</h2>
              <div className="max-w-[680px]">
                {b.p.map((p, j) => (
                  <p key={j} className="mb-4 text-16 leading-[27px] text-[#4b4d52]">
                    {tie(p)}
                  </p>
                ))}
                {b.li.length > 0 && (
                  <ul className="flex flex-col gap-2.5">
                    {b.li.map((li, j) => (
                      <li key={j} className="flex gap-3 text-16 leading-[25px] text-[#4b4d52]">
                        <span aria-hidden className="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-[#b9bbc0]" />
                        {tie(li)}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-8">
          <Link href={`${base(lang)}/#work`} className="ghost-control flex h-[46px] items-center rounded-[10px] px-5 text-15 font-medium">
            ← {t.caseBack}
          </Link>
          <Link href={`${base(lang)}/work/${next.slug}/`} className="flex h-[46px] items-center rounded-[10px] bg-[#27292d] px-5 text-15 font-medium text-white hover:bg-black">
            {t.caseNext}: {nextSide.name} →
          </Link>
        </div>
      </article>

      <ContactSection lang={lang} />
      <SiteFooter lang={lang} />
    </>
  );
}
