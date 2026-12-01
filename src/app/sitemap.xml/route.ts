import { LOCALES } from '@/i18n/translations';
import { getBaseUrl } from '@/server/http';

export const dynamic = 'force-dynamic';

// Dynamic multilingual SEO sitemap.xml with hreflang annotations
export function GET(request: Request) {
  const baseUrl = getBaseUrl(request.headers);
  const today = new Date().toISOString().split('T')[0];
  const langs = LOCALES.map((locale) => locale.code);

  const alternates = langs
    .map(
      (lang) =>
        `    <xhtml:link rel="alternate" hreflang="${lang}" href="${baseUrl}/${lang === 'en' ? '' : `?lang=${lang}`}" />`
    )
    .join('\n');

  const urls = langs
    .map(
      (lang) => `  <url>
    <loc>${baseUrl}/${lang === 'en' ? '' : `?lang=${lang}`}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${lang === 'en' ? '1.0' : '0.9'}</priority>
${alternates}
    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}/" />
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
