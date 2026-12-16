import { ui, base, TG, MAIL, type Lang } from "@/lib/i18n";
import { asset } from "@/lib/base-path";
import { tie } from "@/lib/tie";

export function ContactSection({ lang }: { lang: Lang }) {
  const t = ui[lang];
  return (
    <section id="contact" className="page-wrap py-16 md:py-24">
      <div className="card flex flex-col items-start gap-6 p-8 md:flex-row md:items-center md:justify-between md:p-12">
        <div className="max-w-[560px]">
          <p className="section-num">{t.contactNum}</p>
          <h2 className="mt-2 text-32 font-medium max-md:text-24">{t.contactTitle}</h2>
          <p className="mt-3 text-16 leading-[26px] text-[var(--muted-foreground)]">{tie(t.contactText)}</p>
        </div>
        <div className="flex w-full flex-col gap-3 md:w-auto md:min-w-[280px]">
          <a
            href={TG}
            target="_blank"
            rel="noopener"
            className="lime-control flex h-[52px] items-center justify-center rounded-[12px] px-6 text-16 font-medium"
          >
            {t.tgCta} ↗
          </a>
          <a
            href={MAIL}
            className="ghost-control flex h-[52px] items-center justify-center rounded-[12px] px-6 text-16 font-medium"
          >
            {t.mailCta} ↗
          </a>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const b = base(lang);
  const navCols: [string, readonly (readonly [string, string])[]][] = [
    [
      t.footNavTitle,
      [
        [t.navWork, `${b}/#work`],
        [t.navPricing, `${b}/pricing/`],
        [t.navStudio, `${b}/#about`],
        [t.navContact, `${b}/#contact`],
      ],
    ],
    [t.footLegalTitle, [...t.footLinks, [t.footDelete, `${b}/delete-account/`] as const]],
    [
      t.footContactTitle,
      [
        ["Telegram · @rickytickytavylm", TG],
        ["rickytickytavy@gmail.com", MAIL],
        [t.footPdf, asset("/Melniapps_Price_List.pdf")],
      ],
    ],
  ];

  return (
    <footer className="border-t border-[var(--border)]">
      <div className="page-wrap grid gap-10 py-12 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:py-16">
        <div>
          <p className="text-18 font-semibold tracking-tight">MELNI APPS</p>
          <p className="mt-3 max-w-[280px] text-14 leading-[22px] text-[var(--muted-foreground)]">{tie(t.footTagline)}</p>
        </div>
        {navCols.map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <p className="section-num">{title}</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {links.map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    {...(href.startsWith("http") || href.startsWith("mailto") ? { target: "_blank", rel: "noopener" } : {})}
                    className="text-14 text-[#4b4d52] transition-colors hover:text-black"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-[var(--border)]">
        <div className="page-wrap flex flex-col gap-2 py-6 text-13 text-[var(--muted-foreground)] md:flex-row md:items-center md:justify-between">
          <p>{t.footerCopy}</p>
          <p>melniapps.com</p>
        </div>
      </div>
    </footer>
  );
}
