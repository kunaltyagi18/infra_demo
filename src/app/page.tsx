import type { Metadata } from "next";
import { HomePage } from "@/components/site-home";
import { brand, description, media } from "@/lib/client-content";
import { firstQueryValue, type SiteSearchParams } from "@/lib/site-navigation";
import { canonicalPath, siteOrigin } from "@/lib/site-metadata";

const title = brand + " | Construction & Interior Design in Faridabad";

export async function generateMetadata(): Promise<Metadata> {
  const origin = await siteOrigin();

  return {
    title,
    description,
    ...canonicalPath("/"),
    openGraph: {
      type: "website",
      title,
      description,
      images: [new URL(media("work-visuals/warm-beige-entrance-hero.webp"), origin)],
    },
  };
}

export default async function Page({ searchParams }: { searchParams: SiteSearchParams }) {
  const { service } = await searchParams;
  return <HomePage requestedService={firstQueryValue(service)} />;
}
