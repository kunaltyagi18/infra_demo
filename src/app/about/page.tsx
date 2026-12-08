import type { Metadata } from "next";
import { canonicalPath } from "@/lib/site-metadata";
import { AboutIntro } from "@/components/about-intro";
import { ClientGrid } from "@/components/client-marquee";
import { SitePage } from "@/components/site-shell";
import { FeaturedProjects, Leadership } from "@/components/site-home";
import { brand, description, media } from "@/lib/client-content";

export const metadata: Metadata = {
  title: "About Us | " + brand,
  description,
  ...canonicalPath("/about"),
};

export default function AboutPage() {
  return (
    <SitePage
      title="About Us"
      image={media("work-visuals/commercial-facade-hero.webp")}
      intro={description}
    >
      <AboutIntro />
      <Leadership />
      <FeaturedProjects />
      <ClientGrid />
    </SitePage>
  );
}
