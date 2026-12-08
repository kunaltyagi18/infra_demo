import { afterEach, describe, expect, it, vi } from "vitest";
import { submitEnquiry } from "@/app/actions/submit-enquiry";
import { email, enquiryEndpoint } from "@/lib/client-content";
import { createConsultationMailto } from "@/lib/consultation-mailto";
import { validateEnquiry } from "@/lib/enquiry-validation";

function sampleEnquiry() {
  const form = new FormData();
  form.set("name", "  A.  K. Sharma  ");
  form.set("email", "test+project@example.co.in");
  form.set("phone", "+91 98765-43210");
  form.set("subject", "Office interiors");
  form.set("message", "We are planning a new office.\nPlease send us an estimate.");
  return form;
}

afterEach(() => vi.unstubAllGlobals());

describe("enquiry validation", () => {
  it("accepts initials, international numbers and an omitted location", () => {
    expect(validateEnquiry(sampleEnquiry())).toMatchObject({
      ok: true,
      values: { name: "A. K. Sharma", city: "", phone: "+91 98765-43210" },
    });
  });

  it("accepts Unicode names", () => {
    const form = sampleEnquiry();
    form.set("name", "अंजलि शर्मा");
    expect(validateEnquiry(form).ok).toBe(true);
  });

  it.each([
    ["name", "Test 123"],
    ["name", "A."],
    ["email", "test@example"],
    ["email", "test..user@example.com"],
    ["phone", "1234"],
    ["phone", "+91 00000 00000"],
    ["phone", "+1234567890123456"],
    ["city", "!!!"],
    ["subject", "  "],
    ["subject", "A!!!"],
    ["subject", "Plans\r\nBcc: other@example.com"],
    ["message", "    \n "],
    ["message", "A!!!!!!!!!!"],
    ["message", "x".repeat(2001)],
  ])("rejects an invalid %s value", (field, value) => {
    const form = sampleEnquiry();
    form.set(field, value);
    expect(validateEnquiry(form)).toMatchObject({
      ok: false,
      errors: { [field]: expect.any(String) },
    });
  });

  it("rejects duplicate fields and file uploads", () => {
    const form = sampleEnquiry();
    form.append("email", "other@example.com");
    form.set("message", new File(["example"], "example.txt"));
    expect(validateEnquiry(form)).toMatchObject({
      ok: false,
      errors: { email: expect.any(String), message: expect.any(String) },
    });
  });
});

describe("consultation email draft", () => {
  it("keeps special characters inside the message and uses the company recipient", () => {
    const draft = new URL(
      createConsultationMailto({
        name: "Anjali Sharma",
        email: "anjali+project@example.com",
        phone: "+91 98765-43210",
        city: "Faridabad",
        subject: "Construction & interiors",
        message: "Office interiors\nBudget includes finishes & lighting? cc=sample@example.com",
      }),
    );
    expect(draft.protocol).toBe("mailto:");
    expect(draft.pathname).toBe(email);
    expect(draft.searchParams.get("subject")).toBe("Construction & interiors");
    expect(draft.searchParams.has("cc")).toBe(false);
    expect(draft.searchParams.get("body")?.split("\r\n")).toEqual([
      "Office interiors",
      "Budget includes finishes & lighting? cc=sample@example.com",
      "",
      "Name: Anjali Sharma",
      "Email: anjali+project@example.com",
      "Phone: +91 98765-43210",
      "Project location: Faridabad",
    ]);
  });
});

describe("enquiry submission", () => {
  it("rejects invalid submissions on the server before contacting the mail service", async () => {
    const mail = vi.fn();
    vi.stubGlobal("fetch", mail);
    expect(await submitEnquiry(new FormData())).toMatchObject({ status: "invalid" });
    expect(mail).not.toHaveBeenCalled();
  });

  it("forwards the existing payload and handles failure followed by a retry", async () => {
    const mail = vi.fn().mockResolvedValueOnce({ ok: false }).mockResolvedValueOnce({ ok: true });
    vi.stubGlobal("fetch", mail);
    const form = sampleEnquiry();
    form.set("city", "  Faridabad  ");
    expect(await submitEnquiry(form)).toEqual({ status: "failed" });
    expect(await submitEnquiry(form)).toEqual({ status: "sent" });
    expect(mail).toHaveBeenLastCalledWith(
      enquiryEndpoint,
      expect.objectContaining({ method: "POST", redirect: "error" }),
    );
    expect(JSON.parse(mail.mock.lastCall?.[1].body)).toEqual({
      name: "A. K. Sharma",
      from: "test+project@example.co.in",
      number: "+91 98765-43210",
      subject: "Office interiors",
      message:
        "We are planning a new office.\nPlease send us an estimate.\n\nProject location: Faridabad",
    });
  });
});
