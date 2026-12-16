import type { Metadata } from "next";
import "../globals.css";
import { RootShell } from "@/components/root-shell";

export const metadata: Metadata = {
  metadataBase: new URL("https://melniapps.com"),
  title: {
    default: "MELNI APPS — Приложения, которые меняют жизни",
    template: "%s | MELNI APPS",
  },
  description:
    "Студия продуктовой разработки и прикладного ИИ под руководством Леонида Мельничука. Веб-платформы, приложения iOS и Android, CRM и интеграции LLM.",
  alternates: {
    canonical: "https://melniapps.com/ru/",
    languages: { en: "https://melniapps.com/", ru: "https://melniapps.com/ru/" },
  },
  icons: { icon: "/favicon.jpg" },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: "MELNI APPS",
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
  },
};

export default function RuLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="ru">{children}</RootShell>;
}
