import type { Metadata } from "next";
import { canonicalPath } from "@/lib/site-metadata";
import { Services } from "@/components/service-catalogue";
import { firstQueryValue, type SiteSearchParams } from "@/lib/site-navigation";
import { SitePage } from "@/components/site-shell";
import { FeaturedServices } from "@/components/featured-services";
import { ServiceDetails } from "@/components/site-home";
import { brand, media } from "@/lib/client-content";

const intro =
  "Explore residential, commercial, institutional and industrial construction, plus interior design for offices, homes and institutions.";

export const metadata: Metadata = {
  title: "Services | " + brand,
  description: intro,
  ...canonicalPath("/services"),
};

export default async function ServicesPage({ searchParams }: { searchParams: SiteSearchParams }) {
  const { category } = await searchParams;
  return (
    <SitePage
      title="Construction & Interior Services"
      image={media("work-visuals/construction-example.webp")}
      intro={intro}
    >
      <FeaturedServices />
      <ServiceDetails />
      <Services category={firstQueryValue(category)} />
    </SitePage>
  );
}
