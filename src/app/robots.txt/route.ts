import { getBaseUrl } from '@/server/http';

export const dynamic = 'force-dynamic';

// Dynamic SEO robots.txt
export function GET(request: Request) {
  const baseUrl = getBaseUrl(request.headers);
  return new Response(`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${baseUrl}/sitemap.xml\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
