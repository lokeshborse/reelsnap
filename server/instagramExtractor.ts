import type { ExtractionResult, MediaItem, ExtractErrorCode } from '../src/types/media.ts';

const INSTAGRAM_ALLOWED_HOSTS = new Set([
  'instagram.com',
  'www.instagram.com',
  'm.instagram.com',
  'instagr.am',
  'www.instagr.am',
]);

const MEDIA_CDN_SUFFIXES = [
  '.cdninstagram.com',
  '.fbcdn.net',
  '.instagram.com',
];

const MEDIA_CDN_EXACT = new Set([
  'cdninstagram.com',
  'fbcdn.net',
  'scontent.cdninstagram.com',
  'instagram.com',
  'www.instagram.com',
]);

const BROWSER_USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

// Instagram serves server-rendered embed/meta payloads to crawler/CLI user-agents,
// whereas desktop browser UAs receive an empty client-side React SPA shell without cookies.
const EMBED_USER_AGENTS = [
  'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)',
  'curl/8.5.0',
];

const PAGE_META_USER_AGENT = 'WhatsApp/2.23.20.0';
const GOOGLEBOT_USER_AGENT = 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)';

const SHORTCODE_REGEX = /^[A-Za-z0-9_-]{5,40}$/;

export class ExtractionError extends Error {
  code: ExtractErrorCode;
  statusCode: number;

  constructor(code: ExtractErrorCode, message: string, statusCode = 400) {
    super(message);
    this.name = 'ExtractionError';
    this.code = code;
    this.statusCode = statusCode;
  }
}

export function isIpLiteral(hostname: string): boolean {
  const clean = hostname.replace(/^\[|\]$/g, '');
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(clean)) return true;
  if (clean.includes(':')) return true;
  return false;
}

export function isAllowedInstagramHost(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  if (isIpLiteral(lower)) return false;
  return INSTAGRAM_ALLOWED_HOSTS.has(lower);
}

export function isAllowedMediaCdnUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    if (parsed.username || parsed.password) return false;
    const host = parsed.hostname.toLowerCase();
    if (!host || isIpLiteral(host) || host === 'localhost') return false;
    if (MEDIA_CDN_EXACT.has(host)) return true;
    return MEDIA_CDN_SUFFIXES.some((suffix) => host.endsWith(suffix));
  } catch {
    return false;
  }
}

export function sanitizeFilename(raw: string, fallback = 'reelsnap_media.mp4'): string {
  const cleaned = raw
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .replace(/\.{2,}/g, '.')
    .slice(0, 100);
  if (!cleaned || cleaned.startsWith('.')) return fallback;
  return cleaned;
}

function unescapeUrlString(raw: string): string {
  return raw
    .replace(/\\u0026/g, '&')
    .replace(/\\u0025/g, '%')
    .replace(/\\u003d/g, '=')
    .replace(/\\\//g, '/')
    .replace(/&amp;/g, '&')
    .trim();
}

function extractShortcodeFromPath(pathname: string): { shortcode: string; contentType: 'p' | 'reel' | 'tv' } | null {
  const segments = pathname.split('/').filter(Boolean);
  for (let i = 0; i < segments.length - 1; i++) {
    const seg = segments[i].toLowerCase();
    const next = segments[i + 1];
    if ((seg === 'p' || seg === 'reel' || seg === 'reels' || seg === 'tv') && SHORTCODE_REGEX.test(next)) {
      const normalizedType = seg === 'reels' ? 'reel' : (seg as 'p' | 'reel' | 'tv');
      return { shortcode: next, contentType: normalizedType };
    }
  }
  return null;
}

async function fetchWithTimeout(url: string, init: RequestInit = {}, timeoutMs = 12000): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      ...init,
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

async function resolveShareLink(initialUrl: URL): Promise<URL> {
  let current = initialUrl;
  for (let hop = 0; hop < 4; hop++) {
    const resp = await fetchWithTimeout(
      current.toString(),
      {
        method: 'GET',
        redirect: 'manual',
        headers: {
          'User-Agent': BROWSER_USER_AGENT,
          Accept: 'text/html,application/xhtml+xml',
        },
      },
      10000
    );

    const location = resp.headers.get('location');
    if (resp.status >= 300 && resp.status < 400 && location) {
      const nextUrl = new URL(location, current);
      if (nextUrl.protocol === 'http:') {
        nextUrl.protocol = 'https:';
      }
      if (nextUrl.protocol !== 'https:' || !isAllowedInstagramHost(nextUrl.hostname)) {
        throw new ExtractionError('INVALID_URL', 'Redirect pointed outside Instagram.', 400);
      }

      // Unwrap /accounts/login/?next=... if Instagram bounces a share link through login
      if (nextUrl.pathname.includes('/accounts/login')) {
        const nextParam = nextUrl.searchParams.get('next');
        if (nextParam) {
          try {
            const unwrapped = new URL(nextParam, 'https://www.instagram.com');
            if (isAllowedInstagramHost(unwrapped.hostname) && extractShortcodeFromPath(unwrapped.pathname)) {
              return unwrapped;
            }
          } catch {
            // Ignore malformed next param
          }
        }
      }

      current = nextUrl;
      if (extractShortcodeFromPath(current.pathname)) {
        return current;
      }
      continue;
    }
    break;
  }
  return current;
}

export async function parseInstagramInputUrl(
  rawInput: string
): Promise<{ shortcode: string; contentType: 'p' | 'reel' | 'tv'; postUrl: string }> {
  const trimmed = rawInput.trim();
  if (!trimmed || trimmed.length > 2048) {
    throw new ExtractionError('INVALID_URL', 'Please paste a valid Instagram post or Reel URL.', 400);
  }

  let normalizedInput = trimmed;
  if (!/^https?:\/\//i.test(normalizedInput)) {
    normalizedInput = `https://${normalizedInput}`;
  }

  let parsed: URL;
  try {
    parsed = new URL(normalizedInput);
  } catch {
    throw new ExtractionError('INVALID_URL', 'The URL format is not valid.', 400);
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new ExtractionError('INVALID_URL', 'Only HTTP and HTTPS Instagram links are supported.', 400);
  }

  parsed.protocol = 'https:';

  if (!isAllowedInstagramHost(parsed.hostname)) {
    throw new ExtractionError(
      'INVALID_URL',
      'Please enter an Instagram link (instagram.com or instagr.am).',
      400
    );
  }

  let extracted = extractShortcodeFromPath(parsed.pathname);

  if (!extracted && parsed.pathname.toLowerCase().includes('/share/')) {
    const resolved = await resolveShareLink(parsed);
    extracted = extractShortcodeFromPath(resolved.pathname);
  }

  if (!extracted) {
    if (parsed.pathname.toLowerCase().includes('/stories/')) {
      throw new ExtractionError(
        'UNSUPPORTED_URL',
        'Instagram Stories require account login. Please paste a public Post, Reel, or Carousel link.',
        400
      );
    }
    throw new ExtractionError(
      'UNSUPPORTED_URL',
      'Could not find a Post, Reel, or Video ID in that Instagram URL.',
      400
    );
  }

  const postUrl = `https://www.instagram.com/${extracted.contentType}/${extracted.shortcode}/`;
  return {
    shortcode: extracted.shortcode,
    contentType: extracted.contentType,
    postUrl,
  };
}

function deduplicateMedia(items: MediaItem[]): MediaItem[] {
  const seen = new Set<string>();
  const unique: MediaItem[] = [];
  for (const item of items) {
    if (!isAllowedMediaCdnUrl(item.url)) continue;
    const key = item.url.split('?')[0];
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push({
      ...item,
      thumbnailUrl: isAllowedMediaCdnUrl(item.thumbnailUrl) ? item.thumbnailUrl : item.url,
    });
  }
  return unique;
}

function pickBestGraphDisplayImage(
  displayResources: Array<{ src?: string; config_width?: number; config_height?: number }> | undefined,
  displayUrl: unknown,
  thumbnailSrc: unknown
): string | undefined {
  let bestSrc: string | undefined;
  let bestArea = -1;

  if (Array.isArray(displayResources)) {
    for (const entry of displayResources) {
      if (typeof entry?.src !== 'string' || !entry.src) continue;
      const area = (entry.config_width ?? 0) * (entry.config_height ?? 0);
      if (area > bestArea) {
        bestArea = area;
        bestSrc = entry.src;
      }
    }
  }

  // Instagram sorts display_resources largest-first (and ends with 150x150 crop).
  // Prefer the max-area resource when dimensions exist, otherwise fall back to full display_url.
  if (bestArea > 0 && bestSrc) return bestSrc;
  if (typeof displayUrl === 'string' && displayUrl) return displayUrl;
  if (bestSrc) return bestSrc;
  return typeof thumbnailSrc === 'string' ? thumbnailSrc : undefined;
}

function buildMediaFromGraphNode(
  node: Record<string, unknown>,
  shortcode: string
): {
  media: MediaItem[];
  authorUsername?: string;
  authorName?: string;
  caption?: string;
} {
  const media: MediaItem[] = [];
  const owner = node.owner as Record<string, unknown> | undefined;
  const authorUsername = typeof owner?.username === 'string' ? owner.username : undefined;
  const authorName = typeof owner?.full_name === 'string' ? owner.full_name : undefined;

  let caption: string | undefined;
  const captionEdges = (node.edge_media_to_caption as { edges?: Array<{ node?: { text?: string } }> } | undefined)
    ?.edges;
  if (Array.isArray(captionEdges) && captionEdges[0]?.node?.text) {
    caption = captionEdges[0].node.text.slice(0, 320);
  } else if (typeof (node.caption as { text?: string } | undefined)?.text === 'string') {
    caption = ((node.caption as { text: string }).text).slice(0, 320);
  }

  const sidecarEdges = (
    node.edge_sidecar_to_children as { edges?: Array<{ node?: Record<string, unknown> }> } | undefined
  )?.edges;

  let incompleteVideo = false;

  const pushSingleNode = (itemNode: Record<string, unknown>, index: number) => {
    const isVideo = Boolean(itemNode.is_video || itemNode.video_url);
    const dims = itemNode.dimensions as { width?: number; height?: number } | undefined;
    const displayResources = itemNode.display_resources as Array<{ src?: string; config_width?: number; config_height?: number }> | undefined;
    const bestImage = pickBestGraphDisplayImage(
      displayResources,
      itemNode.display_url,
      itemNode.thumbnail_src
    );

    if (isVideo) {
      if (typeof itemNode.video_url === 'string' && itemNode.video_url) {
        const videoUrl = unescapeUrlString(itemNode.video_url);
        const thumbUrl = bestImage ? unescapeUrlString(bestImage) : videoUrl;
        media.push({
          id: `${shortcode}_${index + 1}`,
          type: 'video',
          url: videoUrl,
          thumbnailUrl: thumbUrl,
          width: dims?.width,
          height: dims?.height,
          durationSec: typeof itemNode.video_duration === 'number' ? Math.round(itemNode.video_duration) : undefined,
          filename: sanitizeFilename(`reelsnap_${shortcode}_${index + 1}.mp4`),
        });
      } else {
        // Video node without video_url: signal incomplete so page extractor fetches full MP4
        incompleteVideo = true;
      }
      return;
    }

    if (bestImage) {
      const imgUrl = unescapeUrlString(bestImage);
      media.push({
        id: `${shortcode}_${index + 1}`,
        type: 'image',
        url: imgUrl,
        thumbnailUrl: imgUrl,
        width: dims?.width,
        height: dims?.height,
        filename: sanitizeFilename(`reelsnap_${shortcode}_${index + 1}.jpg`),
      });
    }
  };

  if (Array.isArray(sidecarEdges) && sidecarEdges.length > 0) {
    sidecarEdges.forEach((edge, idx) => {
      if (edge?.node) {
        pushSingleNode(edge.node, idx);
      }
    });
  } else {
    pushSingleNode(node, 0);
  }

  return {
    media: incompleteVideo ? [] : deduplicateMedia(media),
    authorUsername,
    authorName,
    caption,
  };
}

async function tryGraphqlExtraction(
  shortcode: string,
  postUrl: string
): Promise<ExtractionResult | null> {
  const docIds = ['8845758582119845', '10015901848480474'];
  const lsdToken = 'AVqbxe3J_YA';

  for (const docId of docIds) {
    try {
      const body = new URLSearchParams({
        av: '0',
        __d: 'www',
        __user: '0',
        __a: '1',
        __req: '3',
        dpr: '1',
        __ccg: 'UNKNOWN',
        lsd: lsdToken,
        fb_api_caller_class: 'RelayModern',
        fb_api_req_friendly_name: 'PolarisPostActionLoadPostQueryQuery',
        variables: JSON.stringify({
          shortcode,
          fetch_tagged_user_count: null,
          hoisted_comment_id: null,
          hoisted_reply_id: null,
        }),
        server_timestamps: 'true',
        doc_id: docId,
      });

      const response = await fetchWithTimeout(
        'https://www.instagram.com/graphql/query',
        {
          method: 'POST',
          headers: {
            'User-Agent': BROWSER_USER_AGENT,
            'Content-Type': 'application/x-www-form-urlencoded',
            'X-IG-App-ID': '936619743392459',
            'X-FB-LSD': lsdToken,
            'X-ASBD-ID': '129477',
            'Sec-Fetch-Site': 'same-origin',
            'Sec-Fetch-Mode': 'cors',
            Origin: 'https://www.instagram.com',
            Referer: postUrl,
            Accept: '*/*',
          },
          body: body.toString(),
        },
        10000
      );

      if (!response.ok) continue;
      const json = (await response.json()) as {
        data?: {
          xdt_shortcode_media?: Record<string, unknown> | null;
          shortcode_media?: Record<string, unknown> | null;
        };
      };

      const mediaNode = json?.data?.xdt_shortcode_media || json?.data?.shortcode_media;
      if (!mediaNode) continue;

      const parsed = buildMediaFromGraphNode(mediaNode, shortcode);
      if (parsed.media.length > 0) {
        return {
          shortcode,
          postUrl,
          authorUsername: parsed.authorUsername,
          authorName: parsed.authorName,
          caption: parsed.caption,
          media: parsed.media,
          sourceMethod: 'graphql',
          fetchedAt: new Date().toISOString(),
        };
      }
    } catch {
      // Fall through to next docId or next strategy
    }
  }
  return null;
}

function tryParseJsonFromText(html: string, marker: string): Record<string, unknown> | null {
  const idx = html.indexOf(marker);
  if (idx === -1) return null;
  const start = html.indexOf('{', idx + marker.length);
  if (start === -1) return null;

  let depth = 0;
  let inString = false;
  let escaped = false;

  for (let i = start; i < Math.min(html.length, start + 250000); i++) {
    const ch = html[i];
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }
    if (ch === '"') {
      inString = true;
    } else if (ch === '{') {
      depth++;
    } else if (ch === '}') {
      depth--;
      if (depth === 0) {
        try {
          return JSON.parse(html.slice(start, i + 1)) as Record<string, unknown>;
        } catch {
          return null;
        }
      }
    }
  }
  return null;
}

type EmbedParseOutcome = {
  result: ExtractionResult | null;
  fallbackImageResult: ExtractionResult | null;
};

function parseEmbedHtml(
  html: string,
  shortcode: string,
  postUrl: string
): EmbedParseOutcome {
  // 1. Try extracting full gql_data JSON inside embed payload (escaped or raw)
  const contextMatch = html.match(/"contextJSON"\s*:\s*"((?:\\.|[^"\\])+)"/);
  if (contextMatch?.[1]) {
    try {
      const decodedContext = JSON.parse(`"${contextMatch[1]}"`) as string;
      const contextObj = JSON.parse(decodedContext) as {
        context?: { media?: Record<string, unknown> };
        gql_data?: Record<string, unknown>;
      };
      const gqlData = (
        contextObj?.gql_data ||
        contextObj?.context?.media ||
        tryParseJsonFromText(decodedContext, '"gql_data":')
      ) as Record<string, unknown> | undefined;

      const mediaNode =
        (gqlData?.shortcode_media as Record<string, unknown> | undefined) || gqlData;

      if (mediaNode && typeof mediaNode === 'object') {
        const parsed = buildMediaFromGraphNode(mediaNode, shortcode);
        if (parsed.media.length > 0) {
          return {
            result: {
              shortcode,
              postUrl,
              authorUsername: parsed.authorUsername,
              authorName: parsed.authorName,
              caption: parsed.caption,
              media: parsed.media,
              sourceMethod: 'embed',
              fetchedAt: new Date().toISOString(),
            },
            fallbackImageResult: null,
          };
        }
      }
    } catch {
      // Continue to direct regex parsing of embed HTML
    }
  }

  const additionalData = tryParseJsonFromText(html, 'window.__additionalDataLoaded(');
  if (additionalData?.shortcode_media && typeof additionalData.shortcode_media === 'object') {
    const parsed = buildMediaFromGraphNode(
      additionalData.shortcode_media as Record<string, unknown>,
      shortcode
    );
    if (parsed.media.length > 0) {
      return {
        result: {
          shortcode,
          postUrl,
          authorUsername: parsed.authorUsername,
          authorName: parsed.authorName,
          caption: parsed.caption,
          media: parsed.media,
          sourceMethod: 'embed',
          fetchedAt: new Date().toISOString(),
        },
        fallbackImageResult: null,
      };
    }
  }

  // 2. Direct regex fallback for video_url / display_url inside embed HTML
  const media: MediaItem[] = [];
  const videoMatches = Array.from(html.matchAll(/"video_url"\s*:\s*"(https?:\\?\/\\?\/[^"]+)"/g));
  const displayMatches = Array.from(
    html.matchAll(/"display_url"\s*:\s*"(https?:\\?\/\\?\/[^"]+)"/g)
  );

  const firstThumb = displayMatches[0]?.[1] ? unescapeUrlString(displayMatches[0][1]) : undefined;

  videoMatches.forEach((m, idx) => {
    const videoUrl = unescapeUrlString(m[1]);
    media.push({
      id: `${shortcode}_v_${idx + 1}`,
      type: 'video',
      url: videoUrl,
      thumbnailUrl: firstThumb || videoUrl,
      filename: sanitizeFilename(`reelsnap_${shortcode}_${idx + 1}.mp4`),
    });
  });

  if (media.length === 0) {
    displayMatches.forEach((m, idx) => {
      const imgUrl = unescapeUrlString(m[1]);
      media.push({
        id: `${shortcode}_i_${idx + 1}`,
        type: 'image',
        url: imgUrl,
        thumbnailUrl: imgUrl,
        filename: sanitizeFilename(`reelsnap_${shortcode}_${idx + 1}.jpg`),
      });
    });
  }

  const authorMatch = html.match(/class="UsernameText"[^>]*>([^<]+)</i);
  const captionMatch = html.match(/class="Caption"[^>]*>[\s\S]*?<\/a>([\s\S]*?)<div class="CaptionComments"/i);
  const cleanCaption = captionMatch?.[1]
    ? captionMatch[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 320)
    : undefined;

  const dedupedStructured = deduplicateMedia(media);
  if (dedupedStructured.length > 0) {
    return {
      result: {
        shortcode,
        postUrl,
        authorUsername: authorMatch?.[1]?.trim(),
        caption: cleanCaption || undefined,
        media: dedupedStructured,
        sourceMethod: 'embed',
        fetchedAt: new Date().toISOString(),
      },
      fallbackImageResult: null,
    };
  }

  // 3. Bare EmbeddedMediaImage tag: hold as fallback so Reels/carousels without contextJSON
  // still try page extraction (xig_polaris_media) for full videos and carousel slides.
  const imgTagMatch = html.match(
    /<img[^>]+class="[^"]*EmbeddedMediaImage[^"]*"[^>]+src="([^"]+)"/i
  );
  if (imgTagMatch?.[1]) {
    const imgUrl = unescapeUrlString(imgTagMatch[1]);
    const fallbackItems = deduplicateMedia([
      {
        id: `${shortcode}_img_1`,
        type: 'image',
        url: imgUrl,
        thumbnailUrl: imgUrl,
        filename: sanitizeFilename(`reelsnap_${shortcode}_1.jpg`),
      },
    ]);
    if (fallbackItems.length > 0) {
      return {
        result: null,
        fallbackImageResult: {
          shortcode,
          postUrl,
          authorUsername: authorMatch?.[1]?.trim(),
          caption: cleanCaption || undefined,
          media: fallbackItems,
          sourceMethod: 'embed',
          fetchedAt: new Date().toISOString(),
        },
      };
    }
  }

  return { result: null, fallbackImageResult: null };
}

async function tryEmbedExtraction(
  shortcode: string,
  contentType: 'p' | 'reel' | 'tv',
  postUrl: string
): Promise<{
  result: ExtractionResult | null;
  fallbackImageResult: ExtractionResult | null;
  brokenEmbed: boolean;
}> {
  const candidateEmbedUrls =
    contentType === 'reel'
      ? [
          `https://www.instagram.com/reel/${shortcode}/embed/captioned/`,
          `https://www.instagram.com/p/${shortcode}/embed/captioned/`,
        ]
      : [`https://www.instagram.com/p/${shortcode}/embed/captioned/`];

  let brokenEmbed = false;
  let fallbackImageResult: ExtractionResult | null = null;

  for (const userAgent of EMBED_USER_AGENTS) {
    for (const embedUrl of candidateEmbedUrls) {
      try {
        const response = await fetchWithTimeout(
          embedUrl,
          {
            method: 'GET',
            headers: {
              'User-Agent': userAgent,
              Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
              'Accept-Language': 'en-US,en;q=0.9',
              Referer: 'https://www.instagram.com/',
            },
          },
          10000
        );

        if (response.status === 429) {
          throw new ExtractionError(
            'RATE_LIMITED',
            'Instagram temporarily rate-limited requests. Please try again shortly.',
            429
          );
        }
        if (!response.ok) continue;

        const html = await response.text();
        const outcome = parseEmbedHtml(html, shortcode, postUrl);
        if (outcome.result) {
          return { result: outcome.result, fallbackImageResult: null, brokenEmbed: false };
        }
        if (outcome.fallbackImageResult && !fallbackImageResult) {
          fallbackImageResult = outcome.fallbackImageResult;
          // No need to repeat identical bare-image fallback across multiple UAs
          return { result: null, fallbackImageResult, brokenEmbed: false };
        }

        if (html.includes('EmbedBrokenMedia') || html.includes('utm_campaign=invalid')) {
          brokenEmbed = true;
          return { result: null, fallbackImageResult: null, brokenEmbed: true };
        }
      } catch (err) {
        if (err instanceof ExtractionError) throw err;
      }
    }
  }

  return { result: null, fallbackImageResult, brokenEmbed };
}

type PolarisCandidate = {
  url?: string;
  width?: number;
  height?: number;
};

function pickBestPolarisImage(candidates: PolarisCandidate[] | undefined): PolarisCandidate | null {
  if (!Array.isArray(candidates) || candidates.length === 0) return null;

  let bestWithDims: PolarisCandidate | null = null;
  let bestArea = -1;

  for (const cand of candidates) {
    if (typeof cand?.url !== 'string' || !cand.url) continue;
    if (typeof cand.width === 'number' && typeof cand.height === 'number') {
      const area = cand.width * cand.height;
      if (area > bestArea) {
        bestArea = area;
        bestWithDims = cand;
      }
    }
  }
  if (bestWithDims) return bestWithDims;

  // When Instagram omits candidate width/height, the uncropped full-res candidate
  // lacks resize/crop tokens like _s1080x1080 or _p640x640 in stp=.
  const uncropped = candidates.find(
    (c) => typeof c?.url === 'string' && c.url && !/[_-][sp]\d+x\d+/i.test(c.url)
  );
  return uncropped || candidates.find((c) => typeof c?.url === 'string' && c.url) || null;
}

function pickBestPolarisVideo(versions: PolarisCandidate[] | undefined): PolarisCandidate | null {
  if (!Array.isArray(versions) || versions.length === 0) return null;

  let best: PolarisCandidate | null = null;
  let bestArea = -1;

  for (const ver of versions) {
    if (typeof ver?.url !== 'string' || !ver.url) continue;
    const area = (ver.width ?? 0) * (ver.height ?? 0);
    if (area > bestArea) {
      bestArea = area;
      best = ver;
    }
  }

  return best || versions.find((v) => typeof v?.url === 'string' && v.url) || null;
}

function findPolarisMediaObject(root: unknown, depth = 0): Record<string, unknown> | null {
  if (!root || typeof root !== 'object' || depth > 14) return null;
  if (Array.isArray(root)) {
    for (const item of root) {
      const hit = findPolarisMediaObject(item, depth + 1);
      if (hit) return hit;
    }
    return null;
  }

  const record = root as Record<string, unknown>;
  const polaris = record.xig_polaris_media as { if_not_gated_logged_out?: unknown } | undefined;
  if (polaris?.if_not_gated_logged_out && typeof polaris.if_not_gated_logged_out === 'object') {
    return polaris.if_not_gated_logged_out as Record<string, unknown>;
  }

  for (const val of Object.values(record)) {
    const hit = findPolarisMediaObject(val, depth + 1);
    if (hit) return hit;
  }
  return null;
}

function parsePolarisMediaFromHtml(
  html: string,
  shortcode: string,
  postUrl: string
): ExtractionResult | null {
  const scriptMatches = html.matchAll(
    /<script[^>]*type=["']application\/json["'][^>]*>([\s\S]*?)<\/script>/gi
  );

  for (const match of scriptMatches) {
    const scriptBody = match[1];
    if (!scriptBody || !scriptBody.includes('xig_polaris_media')) continue;

    let parsedJson: unknown;
    try {
      parsedJson = JSON.parse(scriptBody);
    } catch {
      continue;
    }

    const mediaObj = findPolarisMediaObject(parsedJson);
    if (!mediaObj) continue;

    const user = mediaObj.user as { username?: string; full_name?: string } | undefined;
    const captionObj = mediaObj.caption as { text?: string } | undefined;
    const carousel = Array.isArray(mediaObj.carousel_media)
      ? (mediaObj.carousel_media as Array<Record<string, unknown>>)
      : [mediaObj];

    const media: MediaItem[] = [];

    carousel.forEach((item, idx) => {
      const videoVersions = item.video_versions as PolarisCandidate[] | undefined;
      const imageCandidates = (item.image_versions2 as { candidates?: PolarisCandidate[] } | undefined)
        ?.candidates;
      const bestVideo = pickBestPolarisVideo(videoVersions);
      const bestImage = pickBestPolarisImage(imageCandidates);
      const origWidth = typeof item.original_width === 'number' ? item.original_width : undefined;
      const origHeight = typeof item.original_height === 'number' ? item.original_height : undefined;

      if (bestVideo?.url) {
        const videoUrl = unescapeUrlString(bestVideo.url);
        const thumbUrl = bestImage?.url ? unescapeUrlString(bestImage.url) : videoUrl;
        media.push({
          id: `${shortcode}_${idx + 1}`,
          type: 'video',
          url: videoUrl,
          thumbnailUrl: thumbUrl,
          width: bestVideo.width || origWidth,
          height: bestVideo.height || origHeight,
          durationSec:
            typeof item.video_duration === 'number' ? Math.round(item.video_duration) : undefined,
          filename: sanitizeFilename(`reelsnap_${shortcode}_${idx + 1}.mp4`),
        });
      } else if (bestImage?.url) {
        const imgUrl = unescapeUrlString(bestImage.url);
        media.push({
          id: `${shortcode}_${idx + 1}`,
          type: 'image',
          url: imgUrl,
          thumbnailUrl: imgUrl,
          width: origWidth || bestImage.width,
          height: origHeight || bestImage.height,
          filename: sanitizeFilename(`reelsnap_${shortcode}_${idx + 1}.jpg`),
        });
      }
    });

    const deduped = deduplicateMedia(media);
    if (deduped.length > 0) {
      return {
        shortcode,
        postUrl,
        authorUsername: typeof user?.username === 'string' ? user.username : undefined,
        authorName: typeof user?.full_name === 'string' ? user.full_name : undefined,
        caption: typeof captionObj?.text === 'string' ? captionObj.text.slice(0, 320) : undefined,
        media: deduped,
        sourceMethod: 'page',
        fetchedAt: new Date().toISOString(),
      };
    }
  }

  return null;
}

function getMetaTag(html: string, property: string): string | undefined {
  const pattern = new RegExp(
    `<meta[^>]+(?:property|name)=["']${property}["'][^>]+content=["']([^"']+)["']`,
    'i'
  );
  const reversePattern = new RegExp(
    `<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${property}["']`,
    'i'
  );
  const match = html.match(pattern) || html.match(reversePattern);
  return match?.[1] ? unescapeUrlString(match[1]) : undefined;
}

async function tryPageMetaExtraction(
  shortcode: string,
  postUrl: string,
  allowMetaImageFallback: boolean
): Promise<ExtractionResult | null> {
  try {
    // 1. Fetch SSR page with Googlebot UA to extract full xig_polaris_media JSON
    // (full original image dimensions, carousel slides, and Reel video_versions).
    const googleResp = await fetchWithTimeout(
      postUrl,
      {
        method: 'GET',
        headers: {
          'User-Agent': GOOGLEBOT_USER_AGENT,
          Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.9',
        },
      },
      10000
    );

    if (googleResp.status === 404) {
      throw new ExtractionError('NOT_FOUND', 'Instagram post not found or removed.', 404);
    }
    if (googleResp.status === 429) {
      throw new ExtractionError(
        'RATE_LIMITED',
        'Instagram temporarily rate-limited requests. Please try again shortly.',
        429
      );
    }
    if (googleResp.url.includes('/accounts/login')) {
      throw new ExtractionError(
        'PRIVATE_OR_LOGIN_REQUIRED',
        'This post appears to be private or restricted by Instagram login.',
        403
      );
    }
    if (googleResp.ok) {
      const googleHtml = await googleResp.text();
      const polarisResult = parsePolarisMediaFromHtml(googleHtml, shortcode, postUrl);
      if (polarisResult) return polarisResult;
    }

    if (!allowMetaImageFallback) {
      return null;
    }

    // 2. Last-resort OpenGraph meta fallback (WhatsApp UA gets og:image/og:video)
    const response = await fetchWithTimeout(
      postUrl,
      {
        method: 'GET',
        headers: {
          'User-Agent': PAGE_META_USER_AGENT,
          Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.9',
        },
      },
      10000
    );

    if (response.status === 404) {
      throw new ExtractionError('NOT_FOUND', 'Instagram post not found or removed.', 404);
    }
    if (response.status === 429) {
      throw new ExtractionError(
        'RATE_LIMITED',
        'Instagram temporarily rate-limited requests. Please try again shortly.',
        429
      );
    }
    if (response.url.includes('/accounts/login')) {
      throw new ExtractionError(
        'PRIVATE_OR_LOGIN_REQUIRED',
        'This post appears to be private or restricted by Instagram login.',
        403
      );
    }
    if (!response.ok) return null;

    const html = await response.text();
    const ogVideo = getMetaTag(html, 'og:video:secure_url') || getMetaTag(html, 'og:video');
    const ogImage = getMetaTag(html, 'og:image') || getMetaTag(html, 'twitter:image');
    const ogTitle = getMetaTag(html, 'og:title');
    const ogDesc = getMetaTag(html, 'og:description');
    const ogUrl = getMetaTag(html, 'og:url');

    const media: MediaItem[] = [];

    if (ogVideo && isAllowedMediaCdnUrl(ogVideo)) {
      media.push({
        id: `${shortcode}_og_v`,
        type: 'video',
        url: ogVideo,
        thumbnailUrl: ogImage && isAllowedMediaCdnUrl(ogImage) ? ogImage : ogVideo,
        filename: sanitizeFilename(`reelsnap_${shortcode}_1.mp4`),
      });
    } else if (ogImage && isAllowedMediaCdnUrl(ogImage)) {
      media.push({
        id: `${shortcode}_og_i`,
        type: 'image',
        url: ogImage,
        thumbnailUrl: ogImage,
        filename: sanitizeFilename(`reelsnap_${shortcode}_1.jpg`),
      });
    }

    const deduped = deduplicateMedia(media);
    if (deduped.length > 0) {
      const usernameMatch =
        ogTitle?.match(/\(@([A-Za-z0-9._]+)\)/) ||
        ogUrl?.match(/instagram\.com\/([A-Za-z0-9._]+)\/(?:p|reel|tv)\//i);
      return {
        shortcode,
        postUrl,
        authorUsername: usernameMatch?.[1],
        caption: ogDesc?.slice(0, 320),
        media: deduped,
        sourceMethod: 'page',
        fetchedAt: new Date().toISOString(),
      };
    }
  } catch (err) {
    if (err instanceof ExtractionError) throw err;
  }
  return null;
}

export async function extractInstagramMedia(rawUrl: string): Promise<ExtractionResult> {
  const { shortcode, contentType, postUrl } = await parseInstagramInputUrl(rawUrl);

  const {
    result: embedResult,
    fallbackImageResult: embedImageFallback,
    brokenEmbed,
  } = await tryEmbedExtraction(shortcode, contentType, postUrl);

  if (embedResult) {
    const hasVideo = embedResult.media.some((item) => item.type === 'video');
    if (contentType !== 'reel' || hasVideo) {
      return embedResult;
    }
  }

  // If embed had no structured JSON (contextJSON: null) or a Reel lacked a video stream,
  // try full SSR xig_polaris_media extraction before accepting any image-only fallback.
  const pageResult = await tryPageMetaExtraction(shortcode, postUrl, !embedImageFallback && !embedResult);
  if (pageResult) return pageResult;

  if (embedResult) return embedResult;
  if (embedImageFallback) return embedImageFallback;

  const graphqlResult = await tryGraphqlExtraction(shortcode, postUrl);
  if (graphqlResult) return graphqlResult;

  if (brokenEmbed) {
    throw new ExtractionError(
      'NOT_FOUND',
      'This Instagram post could not be found, was removed, or belongs to a private account.',
      404
    );
  }

  throw new ExtractionError(
    'EXTRACTION_FAILED',
    'Could not extract media from this link right now. Make sure the Instagram account is public and try again.',
    422
  );
}
