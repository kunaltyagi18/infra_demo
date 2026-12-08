import type { Metadata } from "next";
import { canonicalPath } from "@/lib/site-metadata";
import { Capabilities } from "@/components/capabilities";
import { SitePage } from "@/components/site-shell";
import { brand, media } from "@/lib/client-content";

const intro = "Explore S S INFRA’s construction and interiors capabilities.";

export const metadata: Metadata = {
  title: "Capabilities | " + brand,
  description: intro,
  ...canonicalPath("/amenities"),
};

export default function CapabilitiesPage() {
  return (
    <SitePage title="Capabilities" image={media("client-source/site-survey.webp")} intro={intro}>
      <Capabilities />
    </SitePage>
  );
}
