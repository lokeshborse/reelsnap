# ReelSnap (Next.js)

Free Instagram video / Reel / photo / carousel downloader.
Frontend **and** backend live in one Next.js (App Router) project.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

Optional: copy `.env.example` to `.env.local` and set `APP_URL` for production.

## Structure

```
src/
  app/
    layout.tsx            root layout, fonts, JSON-LD
    page.tsx              home page + per-language SEO metadata (?lang=xx)
    globals.css           Tailwind v4
    icon.png, apple-icon.png
    api/
      extract/route.ts        POST /api/extract      (backend)
      media/proxy/route.ts    GET  /api/media/proxy  (backend, CDN stream proxy)
      health/route.ts         GET  /api/health
    robots.txt/route.ts   dynamic robots.txt
    sitemap.xml/route.ts  dynamic multilingual sitemap
  components/             React UI (client components)
  server/                 server-only code (Instagram extractor, rate limit, helpers)
  i18n/  hooks/  types/  img/
```
