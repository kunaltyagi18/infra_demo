import { headers } from "next/headers";

export function canonicalPath(path: string) {
  const configured = process.env["SITE_URL"];
  return configured ? { alternates: { canonical: new URL(path, configured) } } : {};
}

export async function siteOrigin() {
  const configured = process.env["SITE_URL"];
  if (configured) return new URL(configured).origin;

  const request = await headers();
  const scheme = request.get("x-forwarded-proto") === "https" ? "https" : "http";
  const host = request.get("host") ?? "localhost:3000";
  return new URL(scheme + "://" + host).origin;
}
