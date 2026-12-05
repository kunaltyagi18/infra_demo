"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Tag,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SiteImage } from "@/components/site-image";
import { ImageShine } from "@/components/image-shine";
import { email, enquiryEndpoint, media, services } from "@/lib/client-content";
import styles from "./enquiry-form.module.css";

function EnquiryField({
  icon: Icon,
  label,
  required,
  wide,
  children,
}: {
  icon: LucideIcon;
  label: string;
  required?: boolean;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <label className={styles["field"]} data-wide={wide || undefined}>
      <span className={styles["label"]}>
        <Icon className={styles["icon"]} aria-hidden="true" />
        <span>
          {label}
          {required && (
            <span className={styles["required"]} aria-hidden="true">
              {" "}
              *
            </span>
          )}
        </span>
      </span>
      {children}
    </label>
  );
}

export function EnquiryForm({ requestedService }: { requestedService?: string | undefined } = {}) {
  const defaultSubject = services.find(({ id }) => id === requestedService)?.name;
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  async function sendEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const field = (key: string) => String(data.get(key) ?? "").trim();
    const message = field("message");
    if (!message) {
      const control = form.elements.namedItem("message");
      if (control instanceof HTMLTextAreaElement) {
        control.setCustomValidity("Enter a message about your project.");
        control.reportValidity();
      }
      return;
    }
    setState("sending");

    try {
      const response = await fetch(enquiryEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(60000),
        body: JSON.stringify({
          name: field("name"),
          from: field("email"),
          subject: field("subject"),
          message: [message, field("city") && "Project location: " + field("city")]
            .filter(Boolean)
            .join("\n\n"),
          number: field("phone"),
        }),
      });
      if (!response.ok) {
        setState("failed");
        return;
      }
      form.reset();
      setState("sent");
    } catch {
      setState("failed");
    }
  }

  return (
    <section
      id="enquiry"
      aria-labelledby="enquiry-heading"
      className={`resort-enquiry scroll-mt-20 ${styles["section"]}`}
    >
      <figure className={styles["figure"]}>
        <div className={styles["photo"]}>
          <SiteImage
            src={media("work-visuals/enquiry-dining-room.webp")}
            alt="Dining room concept with a marble table and copper pendant lights"
            sizes="(min-width: 1320px) 480px, (min-width: 768px) 38vw, 94vw"
            loading="lazy"
          />
          <ImageShine />
        </div>
        <figcaption className="sr-only">Residential interiors example</figcaption>
      </figure>
      <div className={styles["content"]}>
        <header>
          <p className={`eyebrow ${styles["eyebrow"]}`}>Get in Touch</p>
          <h2 id="enquiry-heading" className={styles["heading"]}>
            Enquire About <span>Your Project</span>
          </h2>
          <p data-section-copy id="enquiry-help" className={styles["intro"]}>
            Share your contact details and tell us what you’re planning.
          </p>
        </header>
        <form
          method="post"
          onSubmit={sendEnquiry}
          aria-describedby="enquiry-help"
          className={styles["form"]}
        >
          <EnquiryField icon={UserRound} label="Full Name" required>
            <Input
              name="name"
              autoComplete="name"
              placeholder="Enter your full name"
              required
              maxLength={100}
              pattern={String.raw`.*\S.*`}
              className={styles["control"]}
            />
          </EnquiryField>
          <EnquiryField icon={MapPin} label="Project Location (optional)">
            <Input
              name="city"
              autoComplete="address-level2"
              placeholder="Enter project location"
              maxLength={120}
              className={styles["control"]}
            />
          </EnquiryField>
          <EnquiryField icon={Mail} label="Email" required>
            <Input
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Enter your email address"
              required
              maxLength={254}
              className={styles["control"]}
            />
          </EnquiryField>
          <EnquiryField icon={Phone} label="Phone Number" required>
            <Input
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="Enter your phone number"
              required
              maxLength={24}
              pattern={String.raw`\+?\d(?:[ \-]?\d){8,14}`}
              title="Enter 9 to 15 digits. Spaces and hyphens are accepted."
              className={styles["control"]}
            />
          </EnquiryField>
          <EnquiryField icon={Tag} label="Subject" required wide>
            <Input
              name="subject"
              defaultValue={defaultSubject}
              placeholder="Project enquiry / Requirement"
              required
              maxLength={120}
              pattern={String.raw`.*\S.*`}
              className={styles["control"]}
            />
          </EnquiryField>
          <EnquiryField icon={MessageSquare} label="Message" required wide>
            <Textarea
              name="message"
              rows={3}
              placeholder="Tell us more about your project, requirements and timeline…"
              required
              maxLength={2000}
              onInput={(event) => event.currentTarget.setCustomValidity("")}
              className={styles["control"]}
            />
          </EnquiryField>
          <button type="submit" disabled={state === "sending"} className={styles["submit"]}>
            {state === "sending" ? "Sending…" : "Send Enquiry"}{" "}
            <ArrowUpRight size={16} aria-hidden="true" />
          </button>
          {state === "sent" && (
            <p role="status" className={styles["status"]}>
              Your enquiry was sent.
            </p>
          )}
          {state === "failed" && (
            <p role="alert" className={styles["status"]}>
              We couldn’t send your enquiry. Try again or email{" "}
              <a className="underline" href={"mailto:" + email}>
                {email}
              </a>
              .
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
