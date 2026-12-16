import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms of Use",
  alternates: { canonical: "https://melniapps.com/terms/", languages: { en: "https://melniapps.com/terms/", ru: "https://melniapps.com/ru/terms/" } },
};

export default function Page() {
  return (
    <>
      <SiteHeader lang="en" alt="/ru/terms/" />
      <LegalPage lang="en" kind="terms" />
    </>
  );
}
