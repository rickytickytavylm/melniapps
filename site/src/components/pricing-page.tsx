import { asset } from "@/lib/base-path";
import { ui, TG, MAIL, type Lang } from "@/lib/i18n";
import { tie } from "@/lib/tie";
import { pricing } from "@/content/pricing";
import { ContactSection, SiteFooter } from "@/components/site-footer";

export function PricingPage({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const cats = pricing[lang];

  return (
    <>
      <section className="page-wrap pb-8 pt-12 md:pt-16">
        <p className="chip">{t.priceHeroKicker}</p>
        <h1 className="mt-4 max-w-[720px] text-48 font-medium max-md:text-28 max-md:leading-[36px]">
          {t.priceHeroTitle}
        </h1>
        <p className="mt-4 max-w-[640px] text-18 leading-[28px] text-[var(--muted-foreground)] max-md:text-16">
          {tie(t.priceHeroLead)}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={TG} target="_blank" rel="noopener" className="lime-control flex h-[48px] items-center rounded-[10px] px-6 text-15 font-medium">
            {t.priceDiscuss} ↗
          </a>
          <a href={MAIL} className="ghost-control flex h-[48px] items-center rounded-[10px] px-6 text-15 font-medium">
            {t.mailCta} ↗
          </a>
          <a href={asset("/Melniapps_Price_List.pdf")} target="_blank" rel="noopener" className="ghost-control flex h-[48px] items-center rounded-[10px] px-6 text-15 font-medium">
            {t.pricePdf} ↗
          </a>
        </div>
      </section>

      {/* jump nav */}
      <nav className="page-wrap sticky top-[64px] z-40 -mx-0 border-b border-[var(--border)] bg-[rgba(253,253,253,0.9)] py-3 backdrop-blur-md">
        <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
          {cats.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="chip shrink-0 hover:bg-[#e4e5e8]">
              {c.num}
            </a>
          ))}
        </div>
      </nav>

      <div className="page-wrap flex flex-col gap-14 py-10 md:gap-20 md:py-14">
        {cats.filter((c) => c.rows.length > 0).map((c) => (
          <section key={c.id} id={c.id} className="scroll-mt-32">
            <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="section-num">{c.num}</p>
                <h2 className="mt-1.5 text-32 font-medium max-md:text-24">{c.title}</h2>
              </div>
              {c.note && <p className="max-w-[380px] text-13 leading-[20px] text-[var(--muted-foreground)]">{tie(c.note)}</p>}
            </div>
            <ul className="card mt-6 divide-y divide-[var(--border)]">
              {c.rows.map((r) => (
                <li key={r.n} className="flex flex-col gap-1 px-5 py-4 md:flex-row md:items-baseline md:justify-between md:gap-8 md:px-7">
                  <div className="min-w-0">
                    <p className="text-16 font-medium">{r.n}</p>
                    {r.d && <p className="mt-1 text-13 leading-[19px] text-[var(--muted-foreground)]">{tie(r.d)}</p>}
                  </div>
                  <p className="shrink-0 text-16 font-medium md:text-right">{r.p}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}

        {/* custom */}
        <section id="custom" className="card flex scroll-mt-32 flex-col items-start gap-5 p-8 md:flex-row md:items-center md:justify-between md:p-10">
          <div className="max-w-[560px]">
            <h2 className="text-28 font-medium max-md:text-24">{t.customTitle}</h2>
            <p className="mt-3 text-16 leading-[26px] text-[var(--muted-foreground)]">{tie(t.customText)}</p>
          </div>
          <a href={TG} target="_blank" rel="noopener" className="lime-control flex h-[52px] shrink-0 items-center rounded-[12px] px-7 text-16 font-medium">
            {t.customCta} ↗
          </a>
        </section>
      </div>

      <ContactSection lang={lang} />
      <SiteFooter lang={lang} />
    </>
  );
}
