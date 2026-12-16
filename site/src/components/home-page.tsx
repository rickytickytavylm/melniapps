import Link from "next/link";
import { asset } from "@/lib/base-path";
import { base, ui, TG, type Lang } from "@/lib/i18n";
import { tie } from "@/lib/tie";
import { projects } from "@/content/projects";
import { ContactSection, SiteFooter } from "@/components/site-footer";

function SectionHead({ num, title, lede }: { num: string; title: string; lede?: string }) {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="section-num">{num}</p>
        <h2 className="mt-2 max-w-[16em] text-40 font-medium max-md:text-28">{tie(title)}</h2>
      </div>
      {lede && <p className="max-w-[420px] text-16 leading-[26px] text-[var(--muted-foreground)]">{tie(lede)}</p>}
    </div>
  );
}

export function HomePage({ lang }: { lang: Lang }) {
  const t = ui[lang];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* mobile backdrop */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset("/img/hero-hills.webp")}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover md:hidden"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 md:hidden"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(255,255,255,.55) 0%, rgba(255,255,255,0) 40%, rgba(255,255,255,0) 86%, rgba(253,253,253,.75) 100%)",
          }}
        />
        {/* desktop backdrop */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 max-md:hidden"
          style={{
            backgroundImage:
              "linear-gradient(180deg, #dbe4f5 0%, #e2e9f6 25%, #ecf0f9 55%, #f8f9fc 85%, #fdfdfd 100%)",
          }}
        />
        <div className="page-wrap relative flex min-h-[560px] flex-col items-center justify-center gap-7 py-20 text-center max-md:h-[640px] max-md:min-h-0 max-md:justify-between max-md:px-5 max-md:pt-[68px] max-md:pb-16 md:min-h-[640px]">
          <div className="flex flex-col items-center gap-7 max-md:gap-4">
            <h1 className="max-w-[820px] text-48 font-medium max-md:text-[27px] max-md:leading-[33px] max-md:text-[#101418]">
              {t.heroTitle.split("|").map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
            </h1>
            <p className="max-w-[640px] text-18 leading-[28px] text-[#4b4d52] max-md:max-w-[330px] max-md:mt-2 max-md:text-[14px] max-md:leading-[21px] max-md:text-[#101418]/80">
              {tie(t.heroLead)}
            </p>
          </div>
          <div className="flex w-full max-w-[460px] gap-3 max-md:w-auto max-md:max-w-none">
            <a
              href={TG}
              target="_blank"
              rel="noopener"
              className="lime-control hero-btn-primary flex h-[54px] flex-1 items-center justify-center rounded-[12px] px-6 text-16 font-medium max-md:h-[48px] max-md:flex-none max-md:rounded-full max-md:px-8 max-md:text-[15px] max-md:shadow-[0_8px_24px_rgba(10,30,10,0.25)]"
            >
              {t.heroPrimary}
            </a>
            <a
              href="#work"
              className="ghost-control flex h-[54px] flex-1 items-center justify-center rounded-[12px] bg-white/70 px-6 text-16 font-medium max-md:hidden"
            >
              {t.heroSecondary}
            </a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="page-wrap grid grid-cols-2 gap-6 py-12 md:flex md:justify-between md:py-16">
        {t.stats.map(([value, label]) => (
          <div key={label} className="flex flex-col items-center gap-1 md:w-[220px]">
            <p className="text-32 font-medium">{value}</p>
            <p className="text-center text-13 text-[var(--muted-foreground)]">{tie(label)}</p>
          </div>
        ))}
      </section>

      {/* Work */}
      <section id="work" className="page-wrap scroll-mt-20 py-14 md:py-20">
        <SectionHead num={t.workNum} title={t.workTitle} lede={t.workLede} />
        <div className="mt-10 flex flex-col gap-14 md:mt-14 md:gap-20">
          {projects.map((p) => {
            const s = p[lang];
            return (
              <article key={p.slug} className="grid gap-6 md:grid-cols-[1.15fr_0.85fr] md:items-center md:gap-12">
                <a
                  href={s.links[0][1]}
                  className="card group order-first block overflow-hidden"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset(s.img)}
                    alt={s.imgAlt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </a>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="section-num">{p.num} · {s.name}</span>
                    {s.badge && <span className="chip">{s.badge}</span>}
                  </div>
                  <h3 className="mt-3 text-28 font-medium leading-[34px] max-md:text-24">{tie(s.title)}</h3>
                  <p className="mt-3 text-16 leading-[26px] text-[var(--muted-foreground)]">{tie(s.lead)}</p>
                  <p className="mt-3 text-15 leading-[24px] text-[#4b4d52]">{tie(s.more2)}</p>
                  {s.pills.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {s.pills.map((pill) => (
                        <span key={pill} className="chip">{pill}</span>
                      ))}
                    </div>
                  )}
                  <div className="mt-5 flex flex-wrap gap-3">
                    {s.links.map(([label, href], i) =>
                      href.startsWith("http") ? (
                        <a
                          key={label}
                          href={href}
                          target="_blank"
                          rel="noopener"
                          className="ghost-control flex h-[44px] items-center rounded-[10px] px-5 text-15 font-medium"
                        >
                          {label} ↗
                        </a>
                      ) : (
                        <Link
                          key={label}
                          href={href}
                          className={`flex h-[44px] items-center rounded-[10px] px-5 text-15 font-medium ${i === 0 ? "bg-[#27292d] text-white hover:bg-black" : "ghost-control"}`}
                        >
                          {label}
                        </Link>
                      ),
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Recognition */}
      <section id="awards" className="page-wrap scroll-mt-20 py-14 md:py-20">
        <SectionHead num={t.awardsNum} title={t.awardsTitle} lede={t.awardsLede} />
        <div className="-mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
          {t.awards.map((a) => (
            <div key={a.title} className="card w-[78vw] max-w-[320px] shrink-0 snap-start overflow-hidden md:w-auto md:max-w-none">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(a.img)} alt={a.title} loading="lazy" className="aspect-[16/9] w-full object-cover" />
              <div className="p-5">
                <p className="section-num">{a.top}</p>
                <p className="mt-1.5 text-18 font-medium">{a.title}</p>
                <p className="mt-2 text-15 leading-[23px] text-[var(--muted-foreground)]">{tie(a.text)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Principles — static, no animation */}
      <section className="page-wrap py-14 md:py-20">
        <SectionHead num={t.craftNum} title={t.craftTitle} />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {t.craft.map(([title, text], i) => (
            <div key={title} className="card flex flex-col gap-3 p-6">
              <p className="text-24 font-medium text-[#c3c5c9]">{String(i + 1).padStart(2, "0")}</p>
              <p className="text-16 font-medium">{title}</p>
              <p className="text-13 leading-[20px] text-[var(--muted-foreground)]">{tie(text)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Engineering */}
      <section className="page-wrap py-14 md:py-20">
        <SectionHead num={t.engNum} title={t.engTitle} lede={t.engLede} />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {t.eng.map(([num, title, text]) => (
            <div key={num} className="card p-6 md:p-8">
              <p className="section-num">{num}</p>
              <p className="mt-2 text-18 font-medium">{title}</p>
              <p className="mt-2 text-15 leading-[24px] text-[var(--muted-foreground)]">{tie(text)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing teaser */}
      <section id="pricing" className="page-wrap scroll-mt-20 py-14 md:py-20">
        <SectionHead num={t.pricingNum} title={t.pricingTitle} lede={t.pricingLede} />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {t.tiers.map((tier) => (
            <div key={tier.num} className="card flex flex-col p-6 md:p-8">
              <p className="section-num">{tier.num}</p>
              <p className="mt-2 text-18 font-medium">{tier.title}</p>
              <p className="mt-2 text-24 font-medium">{tier.from}</p>
              <ul className="mt-4 flex flex-col gap-2.5 text-15 leading-[22px] text-[var(--muted-foreground)]">
                {tier.rows.map((r) => (
                  <li key={r} className="flex gap-2.5">
                    <span aria-hidden className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[#b9bbc0]" />
                    {tie(r)}
                  </li>
                ))}
              </ul>
              <a
                href={`${base(lang)}/pricing/`}
                className="mt-auto pt-5 text-15 font-medium text-[#4b4d52] underline decoration-[#c9cbd0] underline-offset-4 hover:text-black"
              >
                {tier.link} →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Studio */}
      <section id="about" className="page-wrap scroll-mt-20 py-14 md:py-20">
        <div className="card grid gap-8 p-8 md:grid-cols-[220px_1fr] md:items-center md:p-12">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("/img/leonid.webp")}
            alt={lang === "ru" ? "Леонид Мельничук" : "Leonid Melnichuk"}
            loading="lazy"
            className="aspect-square w-full rounded-[16px] object-cover md:w-[220px]"
          />
          <div>
            <p className="section-num">{t.aboutNum}</p>
            <h2 className="mt-2 text-32 font-medium max-md:text-24">{t.aboutTitle}</h2>
            <p className="mt-3 text-15 font-medium">{t.aboutRole}</p>
            <p className="mt-3 max-w-[640px] text-16 leading-[26px] text-[var(--muted-foreground)]">{tie(t.aboutText)}</p>
          </div>
        </div>
      </section>

      <ContactSection lang={lang} />
      <SiteFooter lang={lang} />
    </>
  );
}
