import type { Metadata } from "next";
import "../globals.css";
import { RootShell } from "@/components/root-shell";

export const metadata: Metadata = {
  metadataBase: new URL("https://melniapps.com"),
  title: {
    default: "MELNI APPS — Apps built to change lives",
    template: "%s | MELNI APPS",
  },
  description:
    "Full-cycle product development and applied AI studio led by Leonid Melnichuk. Web platforms, iOS & Android apps, custom CRMs and LLM integrations.",
  alternates: {
    canonical: "https://melniapps.com/",
    languages: { en: "https://melniapps.com/", ru: "https://melniapps.com/ru/" },
  },
  icons: { icon: "/favicon.jpg" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "MELNI APPS",
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
  },
};

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}
