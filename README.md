# Portfolio — Navjeet Singh

Static site built with Astro. No database, no server, no running costs.

## Run locally

```bash
npm install
npm run dev        # http://localhost:4321
```

## Build

```bash
npm run build      # outputs to dist/
npm run preview
```

## Structure

```
src/
  layouts/Layout.astro     shell: header, nav, footer
  styles/global.css        all styling in one file
  pages/
    index.astro            home
    work.astro             case studies
    writing.astro          articles
    about.astro            bio, experience, education
    research/
      index.astro          research overview
      summary.astro        executive summary
      matrix.astro         12 x 8 governance heatmap
      incidents.astro      five incident briefs
      brief.astro          policy brief (in progress)
public/
  images/                  graphs exported from the research project
```

## Deploy to GitHub Pages (free forever)

1. Create a GitHub repo, push this folder.
2. Repo → Settings → Pages → Source: **GitHub Actions**.
3. Add `.github/workflows/deploy.yml` (Astro's official workflow) — or run `npx astro add` and follow prompts.
4. Set `site` in `astro.config.mjs` to your Pages URL.

Cost: ₹0 for hosting. A custom domain later is ~₹900–1,200/year — the only money you ever spend.

## Editing content

Every page is a single `.astro` file. Text sits inside the HTML, and lists are plain JavaScript
arrays at the top of the file (see `dims` in `research/matrix.astro`). You can edit directly on
GitHub in the browser — no local setup needed.

## Images

The four research graphs live in `public/images/`. To use one:

```html
<figure>
  <img src="/images/graph1-prevention-vs-mitigation.png" alt="Prevention versus mitigation coverage" />
  <figcaption>Figure 1. Prevention against mitigation, summed across five incident scorecards.</figcaption>
</figure>
```
