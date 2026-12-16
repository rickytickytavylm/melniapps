import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Удаление аккаунта",
  alternates: { canonical: "https://melniapps.com/ru/delete-account/", languages: { en: "https://melniapps.com/delete-account/", ru: "https://melniapps.com/ru/delete-account/" } },
};

export default function Page() {
  return (
    <>
      <SiteHeader lang="ru" alt="/delete-account/" />
      <LegalPage lang="ru" kind="delete-account" />
    </>
  );
}
