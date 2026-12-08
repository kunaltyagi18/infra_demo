import type { Metadata } from "next";
import { canonicalPath } from "@/lib/site-metadata";
import { EnquiryForm } from "@/components/enquiry-form";
import { firstQueryValue, type SiteSearchParams } from "@/lib/site-navigation";
import { ArrowUpRight } from "lucide-react";
import { ContactDetails, SitePage } from "@/components/site-shell";
import { address, brand, directions, media } from "@/lib/client-content";

const intro =
  "Contact S S INFRA in Faridabad to discuss your construction or interior design project.";

export const metadata: Metadata = {
  title: "Contact Us | " + brand,
  description: intro,
  ...canonicalPath("/contact"),
};

export default async function ContactPage({ searchParams }: { searchParams: SiteSearchParams }) {
  const { service } = await searchParams;
  return (
    <SitePage
      hasEnquiry
      title="Contact Us"
      image={media("work-visuals/capabilities-workplace.webp")}
      intro={intro}
    >
      <div className="mx-auto max-w-6xl px-4 py-8 md:px-6 md:py-12">
        <EnquiryForm requestedService={firstQueryValue(service)} />
      </div>
      <ContactDetails />
      <section id="location" className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-12 md:px-6 md:pb-16">
        <h2 className="text-2xl font-semibold text-primary">Location</h2>
        <p className="mt-2 text-sm text-muted-foreground">{address}</p>
        <iframe
          data-scroll-image
          title="Map of Faridabad, Haryana"
          src="https://www.google.com/maps?q=Faridabad%2C%20Haryana%20121009&output=embed"
          className="mt-4 h-72 w-full rounded-2xl border border-border"
          loading="lazy"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
        <a
          className="resort-action mt-3 border border-border"
          href={directions}
          target="_blank"
          rel="noreferrer"
        >
          Find Faridabad on Maps <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </section>
    </SitePage>
  );
}
