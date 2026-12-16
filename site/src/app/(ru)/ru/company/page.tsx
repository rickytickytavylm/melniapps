import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Компания",
  description: "MELNI APPS, LLC — реквизиты, основатель Леонид Мельничук, зарегистрирована в Ереване, Армения.",
  alternates: { canonical: "https://melniapps.com/ru/company/", languages: { en: "https://melniapps.com/company/", ru: "https://melniapps.com/ru/company/" } },
};

export default function Page() {
  return (
    <>
      <SiteHeader lang="ru" alt="/company/" />
      <LegalPage lang="ru" kind="company" />
    </>
  );
}
