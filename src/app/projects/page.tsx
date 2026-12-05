import type { Metadata } from "next";
import { canonicalPath } from "@/lib/site-metadata";
import { SitePage } from "@/components/site-shell";
import { Clients, Projects } from "@/components/site-home";
import { ProjectComparison } from "@/components/project-comparison";
import { brand, media } from "@/lib/client-content";

const intro =
  "See S S INFRA’s completed work across construction and interior design and meet the clients the firm has worked with.";

export const metadata: Metadata = {
  title: "Completed Projects | " + brand,
  description: intro,
  ...canonicalPath("/projects"),
};

export default function ProjectsPage() {
  return (
    <SitePage title="Projects" image={media("work-visuals/projects-stonework.webp")} intro={intro}>
      <ProjectComparison />
      <Projects linkable />
      <Clients />
    </SitePage>
  );
}
