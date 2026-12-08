"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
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
import { submitEnquiry } from "@/app/actions/submit-enquiry";
import { email, media, services } from "@/lib/client-content";
import {
  enquiryLimits,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryFieldName,
} from "@/lib/enquiry-validation";
import styles from "./enquiry-form.module.css";

function EnquiryField({
  icon: Icon,
  label,
  required,
  wide,
  name,
  errors,
  children,
}: {
  icon: LucideIcon;
  label: string;
  required?: boolean;
  wide?: boolean;
  name: EnquiryFieldName;
  errors: EnquiryErrors;
  children: ReactNode;
}) {
  return (
    <div className={styles["field"]} data-wide={wide || undefined}>
      <label htmlFor={`enquiry-${name}`} className={styles["label"]}>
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
      </label>
      {children}
      {errors[name] && (
        <span id={`enquiry-error-${name}`} className={styles["error"]}>
          {errors[name]}
        </span>
      )}
    </div>
  );
}

export function EnquiryForm({
  requestedService,
  contactPage = false,
}: { requestedService?: string | undefined; contactPage?: boolean } = {}) {
  const defaultSubject = services.find(({ id }) => id === requestedService)?.name;
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const sending = useRef(false);

  function fieldProps(name: EnquiryFieldName) {
    return {
      id: `enquiry-${name}`,
      name,
      maxLength: enquiryLimits[name],
      readOnly: state === "sending",
      "aria-invalid": errors[name] ? true : undefined,
      "aria-describedby": errors[name] ? `enquiry-error-${name}` : undefined,
      className: styles["control"],
    };
  }

  function showErrors(form: HTMLFormElement, feedback: EnquiryErrors) {
    setErrors(feedback);
    requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
  }

  async function sendEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    setState("idle");
    const validation = validateEnquiry(data);
    if (!validation.ok) {
      showErrors(form, validation.errors);
      return;
    }
    setErrors({});
    sending.current = true;
    setState("sending");

    try {
      const result = await submitEnquiry(data);
      if (result.status === "invalid") {
        setState("idle");
        showErrors(form, result.errors);
        return;
      }
      if (result.status === "sent") form.reset();
      setState(result.status);
    } catch {
      setState("failed");
    } finally {
      sending.current = false;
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
            src={media(
              contactPage
                ? "work-visuals/consultation-materials.webp"
                : "work-visuals/enquiry-dining-room.webp",
            )}
            alt={
              contactPage
                ? "Architectural drawings and finish samples"
                : "Dining room concept with a marble table and copper pendant lights"
            }
            sizes="(min-width: 1320px) 565px, (min-width: 768px) 42vw, 94vw"
            loading="lazy"
          />
          <ImageShine />
        </div>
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
          noValidate
          aria-describedby="enquiry-help"
          className={styles["form"]}
        >
          <EnquiryField icon={UserRound} label="Full Name" name="name" errors={errors} required>
            <Input
              {...fieldProps("name")}
              autoComplete="name"
              placeholder="Enter your full name"
              required
            />
          </EnquiryField>
          <EnquiryField
            icon={MapPin}
            label="Project Location (optional)"
            name="city"
            errors={errors}
          >
            <Input
              {...fieldProps("city")}
              autoComplete="address-level2"
              placeholder="Enter project location"
            />
          </EnquiryField>
          <EnquiryField icon={Mail} label="Email" name="email" errors={errors} required>
            <Input
              {...fieldProps("email")}
              type="email"
              autoComplete="email"
              placeholder="Enter your email address"
              required
            />
          </EnquiryField>
          <EnquiryField icon={Phone} label="Phone Number" name="phone" errors={errors} required>
            <Input
              {...fieldProps("phone")}
              type="tel"
              autoComplete="tel"
              placeholder="Enter your phone number"
              required
            />
          </EnquiryField>
          <EnquiryField icon={Tag} label="Subject" name="subject" errors={errors} required wide>
            <Input
              {...fieldProps("subject")}
              defaultValue={defaultSubject}
              placeholder="Project enquiry / Requirement"
              required
            />
          </EnquiryField>
          <EnquiryField
            icon={MessageSquare}
            label="Message"
            name="message"
            errors={errors}
            required
            wide
          >
            <Textarea
              {...fieldProps("message")}
              rows={3}
              placeholder="Tell us more about your project, requirements and timeline…"
              required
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
