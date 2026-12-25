# raingoesaway.com

Personal site and portfolio for Rainard Distor. Built with Astro 5 and self-hosted Bowlby One and Archivo Variable fonts via Fontsource.

## Stack

- Astro 5 (`astro` and `@astrojs/sitemap`)
- `marked` for Markdown blog essays
- `@fontsource/bowlby-one` and `@fontsource-variable/archivo` (width and weight axes)

## Routes

- `/`: Jeepney-signboard homepage with featured builds, more stops, featured essays, about band, and copy-email contact buttons
- `/about`: Full lists of works and publications, speaking engagements, and recognition
- `/blog`: All essays on AI governance and digital policy
- `/blog/[slug]`: Individual essay pages rendered from `src/content/blog/`

## Run locally

```sh
npm install
npm run dev
```

Build for production:

```sh
npm run build
```

Output goes to `dist/`. Preview the production build with:

```sh
npm run preview
```

## Project data

- `src/data/builds.ts`: Featured project boards and `More stops` links
- `src/data/site.ts`: Site metadata, contact links, featured essay slugs, and homepage highlights
- `src/data/works.ts`, `src/data/speaking.ts`, `src/data/awards.ts`: Full lists shown on `/about`
- `src/content/blog/`: Markdown essay files
