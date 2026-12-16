import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "https://melniapps.com/privacy/", languages: { en: "https://melniapps.com/privacy/", ru: "https://melniapps.com/ru/privacy/" } },
};

export default function Page() {
  return (
    <>
      <SiteHeader lang="en" alt="/ru/privacy/" />
      <LegalPage lang="en" kind="privacy" />
    </>
  );
}
