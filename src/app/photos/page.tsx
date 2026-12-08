import type { Metadata } from "next";
import { canonicalPath } from "@/lib/site-metadata";
import { SitePage } from "@/components/site-shell";
import { PortfolioGallery } from "@/components/portfolio-gallery";
import { brand, media } from "@/lib/client-content";
import { firstQueryValue, type SiteSearchParams } from "@/lib/site-navigation";

const intro = "Browse photos from S S INFRA’s construction and interior projects.";

export const metadata: Metadata = {
  title: "Gallery | " + brand,
  description: intro,
  ...canonicalPath("/photos"),
};

export default async function GalleryPage({ searchParams }: { searchParams: SiteSearchParams }) {
  const { project } = await searchParams;
  const projectId = firstQueryValue(project);

  return (
    <SitePage title="Gallery" image={media("work-visuals/home-lobby.webp")} intro={intro}>
      <PortfolioGallery key={projectId} project={projectId} />
    </SitePage>
  );
}
