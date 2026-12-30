# Green Agri: Next.js version

React components for a static Next.js (App Router, Tailwind v4) site.

## Setup

Run from the root of this repository:

```bash
npx create-next-app@latest ../greenagri-next --ts --tailwind --eslint --app --no-src-dir --import-alias "@/*" --use-npm
cp -r nextjs/app nextjs/components nextjs/lib ../greenagri-next/
cp -r public/. ../greenagri-next/public/
rm ../greenagri-next/app/favicon.ico
cd ../greenagri-next
npm i aos embla-carousel-react
npm i -D @types/aos
npm run dev
```

For a static site, edit the generated `next.config.ts`: **remove**
`cacheComponents` and `partialPrefetching` (static export doesn't support them),
add `output: "export"`, and keep the `turbopack` block that wires up Tailwind:

```ts
const nextConfig: NextConfig = {
  output: "export",
  // turbopack: { ... } as generated
};
```

Then `npm run build` writes the site to `out/`.

AOS notes: [aosinreact.md](./aosinreact.md)

## Design system (from the logo)

| Token | Value | Use |
| --- | --- | --- |
| `brand` | `#00a758` | logo green |
| `brand-dark` | `#00783f` | headings, buttons |
| `brand-deep` | `#0b3b27` | image overlays |
| `gold` | `#cbad3c` | rice-grain accent |
| `cream` | `#f8f6ea` | tinted backgrounds |

Fonts: **Crimson Pro** (headings, matches the logo lettering) and
**Source Sans 3** (body). Edit tokens in `app/globals.css`.

Reuse `ui/Button`, `ui/SectionHeading`, `PageHero`, `.card` and `.field` to keep
new sections consistent.

## Not converted

Unused in the Astro site and superseded or template boilerplate: `Nav`, `Nav2`,
`ShuffleNav`, `Header`, `MainSection`, `Carousel`, `ImagesCollage`, `Journey`,
`who-we-are-card`, `FooterPlane`, `Produtes.jsx`.

## Before going live

- Contact and newsletter forms have no backend (same as before).
- The phone number is a placeholder.
- Company facts: founded 2016, owners are third-generation in the trade, FSSAI is
  the only certification. `cer-1.png` to `cer-3.png` are unused; don't copy them.
- The wholesaler page was empty; it now reuses the home page wholesaler text.
