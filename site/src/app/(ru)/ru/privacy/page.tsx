import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Политика приватности",
  alternates: { canonical: "https://melniapps.com/ru/privacy/", languages: { en: "https://melniapps.com/privacy/", ru: "https://melniapps.com/ru/privacy/" } },
};

export default function Page() {
  return (
    <>
      <SiteHeader lang="ru" alt="/privacy/" />
      <LegalPage lang="ru" kind="privacy" />
    </>
  );
}
