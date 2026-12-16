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
  const title = p ? `${p.en.name} — case study` : "Case study";
  return {
    title,
    description: page0(slug),
    alternates: {
      canonical: `https://melniapps.com/work/${slug}/`,
      languages: { en: `https://melniapps.com/work/${slug}/`, ru: `https://melniapps.com/ru/work/${slug}/` },
    },
  };
}

function page0(slug: string) {
  return cases.en[slug]?.lede || "MELNI APPS case study";
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <>
      <SiteHeader lang="en" alt={`/ru/work/${slug}/`} />
      <CasePage lang="en" slug={slug} />
    </>
  );
}
