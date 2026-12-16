import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { CasePage } from "@/components/case-page";
import { projects } from "@/content/projects";
import { cases } from "@/content/cases";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return {
    title: p ? `${p.ru.name} — кейс` : "Кейс",
    description: cases.ru[slug]?.lede || "Кейс MELNI APPS",
    alternates: {
      canonical: `https://melniapps.com/ru/work/${slug}/`,
      languages: { en: `https://melniapps.com/work/${slug}/`, ru: `https://melniapps.com/ru/work/${slug}/` },
    },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <>
      <SiteHeader lang="ru" alt={`/work/${slug}/`} />
      <CasePage lang="ru" slug={slug} />
    </>
  );
}
