import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import config from "../../next.config.mjs";
import { firstQueryValue } from "@/lib/site-navigation";

describe("App Router", () => {
  it.each(["/", "/about", "/services", "/amenities", "/projects", "/photos", "/contact"])(
    "contains the page module for %s",
    (path) => {
      expect(existsSync(resolve("src/app", path.slice(1), "page.tsx"))).toBe(true);
    },
  );

  it("preserves quote fragments, project aliases and old client bookmarks", async () => {
    const redirects = await config.redirects?.();
    expect(redirects).toEqual(
      expect.arrayContaining([
        { source: "/pricing", destination: "/contact#enquiry", permanent: false },
        { source: "/properties/:slug", destination: "/projects", permanent: false },
        { source: "/en/project.html", destination: "/projects", statusCode: 301 },
      ]),
    );
  });

  it("keeps the first service or category when a query key is repeated", () => {
    expect(firstQueryValue(["interiors", "construction"])).toBe("interiors");
    expect(firstQueryValue(undefined)).toBeUndefined();
  });
});
