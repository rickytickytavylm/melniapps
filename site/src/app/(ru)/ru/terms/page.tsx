import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Условия использования",
  alternates: { canonical: "https://melniapps.com/ru/terms/", languages: { en: "https://melniapps.com/terms/", ru: "https://melniapps.com/ru/terms/" } },
};

export default function Page() {
  return (
    <>
      <SiteHeader lang="ru" alt="/terms/" />
      <LegalPage lang="ru" kind="terms" />
    </>
  );
}
