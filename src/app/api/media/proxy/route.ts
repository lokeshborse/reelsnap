import { isAllowedMediaCdnUrl, sanitizeFilename } from '@/server/instagramExtractor';
import { checkRateLimit, getClientIp } from '@/server/http';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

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

const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

function text(status: number, body: string) {
  return new Response(body, { status, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

// Safe CDN media proxy for preview thumbnails & forced file downloads
export async function GET(request: Request) {
  const ip = getClientIp(request.headers);
  if (!checkRateLimit(`proxy:${ip}`, 90, 60_000)) {
    return text(429, 'Too many requests');
  }

  const params = new URL(request.url).searchParams;
  const mediaUrl = params.get('url') || '';
  const forceDownload = params.get('download') === '1';
  const rawFilename = params.get('filename') || 'reelsnap_media.mp4';

  if (!mediaUrl || !isAllowedMediaCdnUrl(mediaUrl)) {
    return text(400, 'Invalid or unsupported media source');
  }

  try {
    let currentUrl = mediaUrl;
    let upstream: Response | null = null;
    const rangeHeader = !forceDownload ? request.headers.get('range') : null;

    for (let hop = 0; hop < 3; hop++) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 20000);
      try {
        const headers: Record<string, string> = {
          'User-Agent': USER_AGENT,
          Referer: 'https://www.instagram.com/',
          Accept: 'image/*,video/*,*/*;q=0.8',
        };
        if (rangeHeader) headers.Range = rangeHeader;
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
          return text(403, 'Blocked redirect outside Instagram CDN');
        }
        currentUrl = next;
        continue;
      }
      break;
    }

    if (!upstream || (!upstream.ok && upstream.status !== 206) || !upstream.body) {
      return text(upstream?.status === 416 ? 416 : 502, 'Media could not be loaded from Instagram CDN');
    }

    const rawContentType = (upstream.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
    const contentType = SAFE_MEDIA_CONTENT_TYPES.has(rawContentType)
      ? rawContentType
      : forceDownload
        ? 'application/octet-stream'
        : 'image/jpeg';

    const headers = new Headers();

    const contentLengthHeader = upstream.headers.get('content-length');
    if (contentLengthHeader) {
      const len = Number(contentLengthHeader);
      if (!Number.isNaN(len) && len > MAX_PROXY_BYTES) {
        return text(413, 'Media file exceeds size limit');
      }
      // fetch() transparently decodes compressed bodies, so the length would no longer match.
      if (!upstream.headers.get('content-encoding')) {
        headers.set('Content-Length', contentLengthHeader);
      }
    }

    const contentRange = upstream.headers.get('content-range');
    if (upstream.status === 206 && contentRange) {
      headers.set('Content-Range', contentRange);
    }
    const acceptRanges = upstream.headers.get('accept-ranges');
    if (acceptRanges) {
      headers.set('Accept-Ranges', acceptRanges);
    }

    headers.set('Content-Type', contentType);
    headers.set('X-Content-Type-Options', 'nosniff');
    headers.set('Cache-Control', forceDownload ? 'no-store' : 'public, max-age=1800');

    if (forceDownload) {
      const defaultExt = contentType.includes('video') ? 'mp4' : 'jpg';
      const safeName = sanitizeFilename(rawFilename, `reelsnap_download.${defaultExt}`);
      headers.set('Content-Disposition', `attachment; filename="${safeName}"`);
    }

    // Stream through while enforcing the byte cap.
    let transferred = 0;
    const limiter = new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        transferred += chunk.byteLength;
        if (transferred > MAX_PROXY_BYTES) {
          controller.error(new Error('Size limit exceeded'));
          return;
        }
        controller.enqueue(chunk);
      },
    });

    return new Response(upstream.body.pipeThrough(limiter), {
      status: upstream.status === 206 ? 206 : 200,
      headers,
    });
  } catch {
    return text(502, 'Failed to stream media');
  }
}
