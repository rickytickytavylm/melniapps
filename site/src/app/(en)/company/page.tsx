import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Company",
  description: "MELNI APPS, LLC — corporate details, founder Leonid Melnichuk, registered in Yerevan, Armenia.",
  alternates: { canonical: "https://melniapps.com/company/", languages: { en: "https://melniapps.com/company/", ru: "https://melniapps.com/ru/company/" } },
};

export default function Page() {
  return (
    <>
      <SiteHeader lang="en" alt="/ru/company/" />
      <LegalPage lang="en" kind="company" />
    </>
  );
}
