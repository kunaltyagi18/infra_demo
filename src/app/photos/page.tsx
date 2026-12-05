import type { Metadata } from "next";
import { canonicalPath } from "@/lib/site-metadata";
import { SitePage } from "@/components/site-shell";
import { PortfolioGallery } from "@/components/portfolio-gallery";
import { brand, media } from "@/lib/client-content";

const intro = "Browse photos from S S INFRA’s construction and interior projects.";

export const metadata: Metadata = {
  title: "Gallery | " + brand,
  description: intro,
  ...canonicalPath("/photos"),
};

export default function GalleryPage() {
  return (
    <SitePage title="Gallery" image={media("work-visuals/gallery-colonnade.webp")} intro={intro}>
      <PortfolioGallery />
    </SitePage>
  );
}
