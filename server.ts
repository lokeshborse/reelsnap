import express from 'express';
import path from 'path';
import fs from 'fs';
import { Readable } from 'stream';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import {
  extractInstagramMedia,
  ExtractionError,
  isAllowedMediaCdnUrl,
  sanitizeFilename,
} from './server/instagramExtractor.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3001;
const IS_PROD = process.env.NODE_ENV === 'production';

const SUPPORTED_LANGS = [
  'en',
  'mr',
  'hi',
  'es',
  'pt',
  'fr',
  'de',
  'ar',
  'ja',
  'ko',
  'id',
  'tr',
  'it',
  'ru',
];

const SAFE_MEDIA_CONTENT_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'video/mp4',
  'video/quicktime',
  'application/octet-stream',
]);

const MAX_PROXY_BYTES = 120 * 1024 * 1024; // 120 MB cap

// Lightweight sliding-window rate limiter per client IP
const rateBuckets = new Map<string, number[]>();

function checkRateLimit(ip: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(ip) || []).filter((t) => now - t < windowMs);
  if (timestamps.length >= maxRequests) {
    rateBuckets.set(ip, timestamps);
    return false;
  }
  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  if (rateBuckets.size > 5000) {
    rateBuckets.clear();
  }
  return true;
}

function getClientIp(req: express.Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string') {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || 'unknown';
}

function getBaseUrl(req: express.Request): string {
  if (process.env.APP_URL) {
    try {
      const parsed = new URL(process.env.APP_URL);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.origin;
      }
    } catch {
      // Fall back to sanitized request host
    }
  }
  const rawProto = typeof req.headers['x-forwarded-proto'] === 'string'
    ? req.headers['x-forwarded-proto'].split(',')[0].trim().toLowerCase()
    : req.protocol;
  const proto = rawProto === 'http' ? 'http' : 'https';

  const rawHostHeader = req.headers['x-forwarded-host'] || req.headers.host || 'localhost:3000';
  const rawHost = Array.isArray(rawHostHeader) ? rawHostHeader[0] : rawHostHeader.split(',')[0].trim();
  const safeHost = /^[a-zA-Z0-9.-]+(:\d{1,5})?$/.test(rawHost) ? rawHost : 'localhost:3000';
  return `${proto}://${safeHost}`;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  // Dynamic SEO robots.txt
  app.get('/robots.txt', (req, res) => {
    const baseUrl = getBaseUrl(req);
    res.type('text/plain').send(
      `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${baseUrl}/sitemap.xml\n`
    );
  });

  // Dynamic multilingual SEO sitemap.xml with hreflang annotations
  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const today = new Date().toISOString().split('T')[0];

    const alternates = SUPPORTED_LANGS.map(
      (lang) =>
        `    <xhtml:link rel="alternate" hreflang="${lang}" href="${baseUrl}/?lang=${lang}" />`
    ).join('\n');

    const urls = SUPPORTED_LANGS.map(
      (lang) => `  <url>
    <loc>${baseUrl}/${lang === 'en' ? '' : `?lang=${lang}`}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${lang === 'en' ? '1.0' : '0.9'}</priority>
${alternates}
    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}/" />
  </url>`
    ).join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>`;

    res.type('application/xml').send(xml);
  });

  // Free Instagram media extraction endpoint
  app.post('/api/extract', async (req, res) => {
    const ip = getClientIp(req);
    if (!checkRateLimit(`extract:${ip}`, 25, 60_000)) {
      res.status(429).json({
        error: 'RATE_LIMITED',
        message: 'Too many requests. Please wait a moment and try again.',
      });
      return;
    }

    const rawUrl = typeof req.body?.url === 'string' ? req.body.url : '';
    if (!rawUrl.trim()) {
      res.status(400).json({
        error: 'INVALID_URL',
        message: 'Please paste an Instagram link.',
      });
      return;
    }

    try {
      const result = await extractInstagramMedia(rawUrl);
      res.json(result);
    } catch (err) {
      if (err instanceof ExtractionError) {
        res.status(err.statusCode).json({
          error: err.code,
          message: err.message,
        });
        return;
      }
      res.status(500).json({
        error: 'EXTRACTION_FAILED',
        message: 'Unable to fetch this Instagram post right now. Please try again.',
      });
    }
  });

  // Safe CDN media proxy for preview thumbnails & forced file downloads
  app.get('/api/media/proxy', async (req, res) => {
    const ip = getClientIp(req);
    if (!checkRateLimit(`proxy:${ip}`, 90, 60_000)) {
      res.status(429).send('Too many requests');
      return;
    }

    const mediaUrl = typeof req.query.url === 'string' ? req.query.url : '';
    const forceDownload = req.query.download === '1';
    const rawFilename = typeof req.query.filename === 'string' ? req.query.filename : 'reelsnap_media.mp4';

    if (!mediaUrl || !isAllowedMediaCdnUrl(mediaUrl)) {
      res.status(400).send('Invalid or unsupported media source');
      return;
    }

    try {
      let currentUrl = mediaUrl;
      let upstream: Response | null = null;
      const rangeHeader = !forceDownload && typeof req.headers.range === 'string' ? req.headers.range : undefined;

      for (let hop = 0; hop < 3; hop++) {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 20000);
        try {
          const headers: Record<string, string> = {
            'User-Agent':
              'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
            Referer: 'https://www.instagram.com/',
            Accept: 'image/*,video/*,*/*;q=0.8',
          };
          if (rangeHeader) {
            headers.Range = rangeHeader;
          }
          upstream = await fetch(currentUrl, {
            method: 'GET',
            redirect: 'manual',
            signal: controller.signal,
            headers,
          });
        } finally {
          clearTimeout(timeout);
        }

        const location = upstream.headers.get('location');
        if (upstream.status >= 300 && upstream.status < 400 && location) {
          const next = new URL(location, currentUrl).toString();
          if (!isAllowedMediaCdnUrl(next)) {
            res.status(403).send('Blocked redirect outside Instagram CDN');
            return;
          }
          currentUrl = next;
          continue;
        }
        break;
      }

      if (!upstream || (!upstream.ok && upstream.status !== 206) || !upstream.body) {
        res.status(upstream?.status === 416 ? 416 : 502).send('Media could not be loaded from Instagram CDN');
        return;
      }

      const rawContentType = (upstream.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
      const contentType = SAFE_MEDIA_CONTENT_TYPES.has(rawContentType)
        ? rawContentType
        : forceDownload
          ? 'application/octet-stream'
          : 'image/jpeg';

      const contentLengthHeader = upstream.headers.get('content-length');
      if (contentLengthHeader) {
        const len = Number(contentLengthHeader);
        if (!Number.isNaN(len) && len > MAX_PROXY_BYTES) {
          res.status(413).send('Media file exceeds size limit');
          return;
        }
        res.setHeader('Content-Length', contentLengthHeader);
      }

      if (upstream.status === 206) {
        res.status(206);
        const contentRange = upstream.headers.get('content-range');
        if (contentRange) {
          res.setHeader('Content-Range', contentRange);
        }
      }
      const acceptRanges = upstream.headers.get('accept-ranges');
      if (acceptRanges) {
        res.setHeader('Accept-Ranges', acceptRanges);
      }

      res.setHeader('Content-Type', contentType);
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Cache-Control', forceDownload ? 'no-store' : 'public, max-age=1800');

      if (forceDownload) {
        const defaultExt = contentType.includes('video') ? 'mp4' : 'jpg';
        const safeName = sanitizeFilename(rawFilename, `reelsnap_download.${defaultExt}`);
        res.setHeader('Content-Disposition', `attachment; filename="${safeName}"`);
      }

      const nodeStream = Readable.fromWeb(upstream.body as unknown as Parameters<typeof Readable.fromWeb>[0]);
      let transferred = 0;

      nodeStream.on('data', (chunk: Buffer) => {
        transferred += chunk.length;
        if (transferred > MAX_PROXY_BYTES) {
          nodeStream.destroy(new Error('Size limit exceeded'));
        }
      });

      nodeStream.on('error', () => {
        if (!res.headersSent) {
          res.status(502).end();
        } else {
          res.end();
        }
      });

      nodeStream.pipe(res);
    } catch {
      if (!res.headersSent) {
        res.status(502).send('Failed to stream media');
      }
    }
  });

  // Frontend mounting: Vite middleware in dev, static dist/ in prod
  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath, { maxAge: '7d' }));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ReelSnap server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
