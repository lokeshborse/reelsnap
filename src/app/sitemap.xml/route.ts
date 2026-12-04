import { TOOL_PAGE_LIST } from '@/config/toolPages';
import { LOCALES } from '@/i18n/translations';
import { getBaseUrl } from '@/server/http';

export const dynamic = 'force-dynamic';

// Dynamic multi-page & country-wise multilingual SEO sitemap.xml with hreflang annotations
export function GET(request: Request) {
  const baseUrl = getBaseUrl(request.headers);
  const today = new Date().toISOString().split('T')[0];
  const langs = LOCALES.map((locale) => locale.code);

  const urlBlocks: string[] = [];

  for (const page of TOOL_PAGE_LIST) {
    const pathPrefix = page.slug === '/' ? '/' : page.slug;
    const basePriority = page.id === 'home' ? 1.0 : 0.9;

    const alternates = langs
      .map(
        (lang) =>
          `    <xhtml:link rel="alternate" hreflang="${lang}" href="${baseUrl}${pathPrefix}${
            lang === 'en' ? '' : `?lang=${lang}`
          }" />`
      )
      .join('\n');

    for (const lang of langs) {
      const priority = lang === 'en' ? basePriority.toFixed(1) : (basePriority - 0.1).toFixed(1);
      urlBlocks.push(`  <url>
    <loc>${baseUrl}${pathPrefix}${lang === 'en' ? '' : `?lang=${lang}`}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
${alternates}
    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}${pathPrefix}" />
  </url>`);
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlBlocks.join('\n')}
</urlset>`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
