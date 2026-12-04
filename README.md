# Rainier Reyes — Portfolio

Production-oriented portfolio built with the Next.js App Router and TypeScript.

## Getting started

Requires Node.js 20.9+ (Node 22 LTS recommended) and npm. From this directory:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Before deployment, run:

```bash
npm run lint
npm run typecheck
npm run build
npm run start
```

`npm install` generates a package lock. Commit that lockfile once the installation succeeds. Internet access is required for dependency installation and the first `next/font/google` build, which downloads Space Grotesk and serves it locally in the built app.

## Project layout

```text
sourcecode/
├── public/images/              # Project and engineering imagery
├── src/
│   ├── app/                   # App Router: layouts, pages, metadata and SEO
│   │   ├── page.tsx            # Home
│   │   ├── expertise/page.tsx
│   │   ├── sauli/page.tsx
│   │   ├── projects/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx # Statically generated project details
│   │   ├── experience/bloo-pop/page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/            # Shared UI, route sections and small interactions
│   ├── data/                  # Typed project details and image manifest
│   └── lib/site.ts             # Identity, canonical URL and metadata helpers
├── .env.example
├── next.config.ts
├── eslint.config.mjs
├── package.json
└── tsconfig.json
```

## Assets

Project covers and engineering imagery are served from `public/images/`; the centralized paths and dimensions live in `src/data/projects.ts` and `src/data/assets.ts`. The CV is served from `public/documents/Rainier_Reyes_CV.pdf`.

- Hero: mechanical CAD, compartment PCB, software code.
- Expertise: CAD, main PCB, software code.
- SAULI: cabinet, assembly, both PCBs and software code.

The contact section renders verified email, phone, professional profiles and social links directly from `src/data/contact.ts`; there is no contact form or submission backend. Bloo Pop remains the only company experience. Equity OS is the featured independent project. Additional projects remain on the Projects page.

## Architecture and SEO

- Page content is rendered by Server Components, with static project routes generated at build time. Navigation uses ordinary anchor links rendered by Next Link; it does not depend on hash-based page switching.
- Small Client Components handle the 3D pointer effect, scroll reveals, image dialogs, active navigation state and email copying. Contact links and page content remain functional without JavaScript. Scroll effects replay in both directions and honor reduced-motion preferences.
- `next/font/google` loads Space Grotesk globally, including headings, buttons and small labels; there is no Tailwind dependency.
- Metadata, canonical URLs, Open Graph, `robots.txt`, `sitemap.xml`, and home-page ProfilePage/Person JSON-LD are included. Change `NEXT_PUBLIC_SITE_URL` in `.env.local` or Vercel before deployment if the domain changes. Search-engine indexing is not guaranteed.
- Vercel: import the directory as a Next.js project. Use the default Next.js build settings.

## Validation

Run lint, TypeScript validation and a production build before deployment using the commands in **Getting started**.
