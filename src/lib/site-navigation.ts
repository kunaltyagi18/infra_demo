export const nav = [
  ["Home", "/#top"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Gallery", "/photos"],
  ["Capabilities", "/amenities"],
  ["Projects", "/projects"],
  ["Contact Us", "/contact"],
] as const;

export type SiteSearchParams = Promise<Record<string, string | string[] | undefined>>;

export function firstQueryValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}
