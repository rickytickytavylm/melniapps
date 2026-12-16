import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { PricingPage } from "@/components/pricing-page";

export const metadata: Metadata = {
  title: "Pricing",
  description: "MELNI APPS baseline rates: web & Telegram, platforms & mobile, AI/ML, content, research, books, brand and seasonal.",
  alternates: {
    canonical: "https://melniapps.com/pricing/",
    languages: { en: "https://melniapps.com/pricing/", ru: "https://melniapps.com/ru/pricing/" },
  },
};

export default function Page() {
  return (
    <>
      <SiteHeader lang="en" alt="/ru/pricing/" />
      <PricingPage lang="en" />
    </>
  );
}
