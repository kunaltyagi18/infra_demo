/** @type {import("next").NextConfig} */
const config = {
  poweredByHeader: false,
  devIndicators: false,
  skipTrailingSlashRedirect: true,
  images: {
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384, 480],
    qualities: [75, 85],
    localPatterns: [{ pathname: "/ss-infra/**", search: "" }],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/index.php", destination: "/", statusCode: 301 },
      { source: "/en", destination: "/", statusCode: 301 },
      { source: "/en/index.html", destination: "/", statusCode: 301 },
      { source: "/en/about.html", destination: "/about", statusCode: 301 },
      { source: "/en/services.html", destination: "/services", statusCode: 301 },
      { source: "/en/project.html", destination: "/projects", statusCode: 301 },
      { source: "/en/contact.html", destination: "/contact", statusCode: 301 },
      { source: "/floor-plans", destination: "/services", permanent: false },
      { source: "/plans-and-specs", destination: "/services", permanent: false },
      { source: "/blog", destination: "/about", permanent: false },
      { source: "/pricing", destination: "/contact#enquiry", permanent: false },
      { source: "/sell", destination: "/contact#enquiry", permanent: false },
      { source: "/properties", destination: "/projects", permanent: false },
      { source: "/properties/:slug", destination: "/projects", permanent: false },
      { source: "/towers", destination: "/projects", permanent: false },
    ];
  },
};

export default config;
