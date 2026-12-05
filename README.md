# S S INFRA

The S S INFRA website presents the Faridabad firm's construction services, interior design work, technical capabilities and portfolio. It uses Next.js App Router, React, TypeScript and Tailwind CSS.

## Run locally

Use Node.js 20.9 or later and npm.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To preview the production build locally, run:

```sh
npm run build
npm start
```

## Pages and content

| Route        | Content                                                              |
| ------------ | -------------------------------------------------------------------- |
| `/`          | Company overview, service showcase, selected work and enquiry form   |
| `/about`     | Company background, leadership and clients                           |
| `/services`  | Construction and interior design details with a filterable catalogue |
| `/amenities` | Capabilities, construction process and technical standards           |
| `/projects`  | Project comparison and completed-work portfolio                      |
| `/photos`    | Filterable image gallery and photo viewer                            |
| `/contact`   | Enquiry form, contact details and a map                              |

Business details and service descriptions live in `src/lib/client-content.ts`. Shared CSS variables in `src/styles.css` control section headings, card titles and body copy. Fonts and their licenses are in `src/app/fonts`. Served photographs and illustrations are in `public/ss-infra`. The local client source folder `_public_html` is reference material and is excluded from version control.

## Verification

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm audit --omit=dev
```

Browser checks cover responsive layouts, navigation and redirects, service filters, photo viewers, scroll reveals, and the enquiry form. Check blank required fields, malformed email and phone values, and whitespace-only messages. Use mocked HTTP responses to test successful submission and retry behavior without sending an enquiry to the client.

## Deployment

Run `npm ci` and `npm run build`, then start the Next.js server with `npm start`. Set the optional `SITE_URL` to the public origin for canonical URLs and sitemap entries. The form uses the existing client mail endpoint configured in `src/lib/client-content.ts`. No application secrets are required for local development.
