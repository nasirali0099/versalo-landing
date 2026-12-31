# Versalo

A one-page, static Astro landing page for a fictional Shopify translation product. The signup is a client-side demonstration: it validates both fields, shows a result without navigating, and pushes the requested dataLayer event exactly once on a successful submission. It does not collect or store personal data or call a backend.

## Run locally

Requires Node.js 20 or newer.

```sh
npm ci
npm run dev
```

For the production static build:

```sh
npm run build
npm run preview
```

Astro outputs the site to `docs/`, which GitHub Pages can publish directly from `main`. All CSS, JavaScript, the favicon, and the Open Graph card are self-hosted. The public URL is https://nasirali0099.github.io/versalo-landing/.

## Where to edit

- `src/pages/index.astro`: page copy, markup, and SEO metadata
- `public/styles.css`: responsive visual design
- `public/signup.js`: form validation and conversion event
- `public/social-card.png`: Open Graph preview

After making changes, run `npm run build` and commit the updated `docs/` output.

No analytics vendor or real CRM is configured; `window.dataLayer` is initialized locally for the required integration contract.
