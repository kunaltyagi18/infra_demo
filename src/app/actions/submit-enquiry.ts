"use server";

import { enquiryEndpoint } from "@/lib/client-content";
import { validateEnquiry } from "@/lib/enquiry-validation";

export async function submitEnquiry(form: unknown) {
  if (!(form instanceof FormData)) return { status: "failed" } as const;

  const validation = validateEnquiry(form);
  if (!validation.ok) return { status: "invalid", errors: validation.errors } as const;

  const { name, city, email, phone, subject, message } = validation.values;
  try {
    const response = await fetch(enquiryEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      redirect: "error",
      signal: AbortSignal.timeout(60_000),
      body: JSON.stringify({
        name,
        from: email,
        subject,
        message: city ? `${message}\n\nProject location: ${city}` : message,
        number: phone,
      }),
    });
    return { status: response.ok ? "sent" : "failed" } as const;
  } catch {
    return { status: "failed" } as const;
  }
}
