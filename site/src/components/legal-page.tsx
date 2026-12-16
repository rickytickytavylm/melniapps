import { ui, type Lang } from "@/lib/i18n";
import { tie } from "@/lib/tie";
import { legal } from "@/content/legal";
import { ContactSection, SiteFooter } from "@/components/site-footer";

export function LegalPage({ lang, kind }: { lang: Lang; kind: string }) {
  const page = legal[lang][kind];
  return (
    <>
      <article className="page-wrap py-10 md:py-16">
        <p className="section-num">{page.eyebrow}</p>
        <h1 className="mt-3 text-40 font-medium max-md:text-28">{tie(page.title)}</h1>
        {page.lede && (
          <p className="mt-4 max-w-[640px] text-16 leading-[26px] text-[var(--muted-foreground)]">{tie(page.lede)}</p>
        )}
        <div className="mt-10 flex max-w-[820px] flex-col gap-8">
          {page.blocks.map((b, i) => (
            <section key={i}>
              {b.h && <h2 className="mb-2 text-18 font-medium">{b.h}</h2>}
              {b.p.map((p, j) => (
                <p key={j} className="mb-3 text-15 leading-[25px] text-[#4b4d52]">{tie(p)}</p>
              ))}
              {b.li.length > 0 && (
                <ul className="flex flex-col gap-2">
                  {b.li.map((li, j) => (
                    <li key={j} className="flex gap-3 text-15 leading-[23px] text-[#4b4d52]">
                      <span aria-hidden className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[#b9bbc0]" />
                      {tie(li)}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </article>
      <SiteFooter lang={lang} />
    </>
  );
}
