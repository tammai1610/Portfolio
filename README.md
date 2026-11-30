# Tam's Souvenir Shop

The portfolio of Tam Mai, Product Manager and Product Analyst. One long scroll where each section is a display in a small shop.

Built with Next.js (App Router) and TypeScript, plain CSS with custom properties, and Motion for the charm springs.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. `npm run build` makes the production build.

## Where things live

| What | Where |
| --- | --- |
| Every word on the site | `content/site.ts` |
| Colors, fonts, spacing, motion tokens | top of `app/globals.css` |
| Pages | `app/page.tsx` (home), `app/quiescent/page.tsx`, `app/lab/page.tsx` |
| Home displays | `components/home/` |
| Draft drawings | `scripts/draw-art.mjs` generates `components/art/drawings.ts` (`npm run art`) |
| Photos | originals in `public/photos/`, small WebP copies in `public/img/` (`npm run images`) |
| Link preview image | `public/og.jpg` (`node scripts/og.mjs`) |
| SEO | titles and descriptions in `content/site.ts` (`SEO`), `app/sitemap.ts`, `app/robots.ts` |

## Placeholders

Copy in `[square brackets]` shows on the page as a dashed placeholder until it is filled in:
Quiescent launch results, Quiescent screenshots and the five charm notes.
Lines marked `// NEW` in `content/site.ts` are waiting for Tam's yes.

## Drawings

Every drawing is a draft. Review them at `/drafts` (not linked, not indexed). Tam redraws each chosen one by hand
before launch; then swap the generated art for the hand-drawn SVG and delete `app/drafts`.

## The receipt

The receipt at the counter is stored only in the visitor's browser (localStorage). It never sends anything anywhere.

## Old site

The previous Vite version is kept in `legacy/` for reference, including the music player.
