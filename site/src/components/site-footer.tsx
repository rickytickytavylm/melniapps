import { ui, TG, MAIL, type Lang } from "@/lib/i18n";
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
  return (
    <footer className="border-t border-[var(--border)]">
      <div className="page-wrap flex flex-col gap-4 py-8 md:flex-row md:items-center md:justify-between">
        <p className="text-13 text-[var(--muted-foreground)]">{t.footerCopy}</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {t.footLinks.map(([label, href]) => (
            <a key={href} href={href} className="text-13 text-[#4b4d52] hover:text-black">
              {label}
            </a>
          ))}
          <a href={TG} target="_blank" rel="noopener" className="text-13 text-[#4b4d52] hover:text-black">
            @rickytickytavylm
          </a>
        </div>
      </div>
    </footer>
  );
}
