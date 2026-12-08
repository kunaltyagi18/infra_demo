import { email } from "@/lib/client-content";
import type { EnquiryValues } from "@/lib/enquiry-validation";

export function createConsultationMailto({
  subject,
  message,
  name,
  phone,
  email: replyEmail,
  city,
}: EnquiryValues) {
  const body = [
    message,
    "",
    `Name: ${name}`,
    `Email: ${replyEmail}`,
    `Phone: ${phone}`,
    city ? `Project location: ${city}` : null,
  ]
    .filter((line) => line !== null)
    .join("\n")
    .replace(/\r\n|\r|\n/g, "\r\n");

  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
