import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Delete your account",
  alternates: { canonical: "https://melniapps.com/delete-account/", languages: { en: "https://melniapps.com/delete-account/", ru: "https://melniapps.com/ru/delete-account/" } },
};

export default function Page() {
  return (
    <>
      <SiteHeader lang="en" alt="/ru/delete-account/" />
      <LegalPage lang="en" kind="delete-account" />
    </>
  );
}
