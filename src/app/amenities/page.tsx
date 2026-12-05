import type { Metadata } from "next";
import { canonicalPath } from "@/lib/site-metadata";
import { Capabilities } from "@/components/capabilities";
import { SitePage } from "@/components/site-shell";
import { brand, media } from "@/lib/client-content";

const intro = "Explore the construction sectors and interior design disciplines of S S INFRA.";

export const metadata: Metadata = {
  title: "Capabilities | " + brand,
  description: intro,
  ...canonicalPath("/amenities"),
};

export default function CapabilitiesPage() {
  return (
    <SitePage
      title="Capabilities"
      image={media("work-visuals/capabilities-workplace.webp")}
      intro={intro}
    >
      <Capabilities />
    </SitePage>
  );
}
