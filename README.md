# Prime Labs

E-commerce storefront for Prime Labs — research-grade peptides and compounds for laboratory use. Built with Next.js (App Router), Tailwind CSS, and Zustand, deployed as a static export to GitHub Pages at [primelab.us.com](https://primelab.us.com).

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

Outputs a static export to `out/` (configured via `output: "export"` in `next.config.ts`), which GitHub Actions deploys to GitHub Pages on every push to `main`. See `.github/workflows/deploy.yml`.

## Structure

- `src/app` — pages (App Router)
- `src/components` — UI, layout, and feature components
- `src/lib/data.ts` — product catalog, site config, reviews, articles
- `public` — static assets and product images
