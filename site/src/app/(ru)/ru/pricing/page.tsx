import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { PricingPage } from "@/components/pricing-page";

export const metadata: Metadata = {
  title: "Прайс-лист",
  description: "Базовые ставки MELNI APPS: веб и Telegram, платформы и мобайл, ИИ/ML, контент, исследования, книги, бренд и сезонное.",
  alternates: {
    canonical: "https://melniapps.com/ru/pricing/",
    languages: { en: "https://melniapps.com/pricing/", ru: "https://melniapps.com/ru/pricing/" },
  },
};

export default function Page() {
  return (
    <>
      <SiteHeader lang="ru" alt="/pricing/" />
      <PricingPage lang="ru" />
    </>
  );
}
