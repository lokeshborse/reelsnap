import type { ExtractionContentKind, ExtractionResult, MediaItem, ExtractErrorCode } from '@/types/media';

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

const RESERVED_IG_SEGMENTS = new Set([
  'p',
  'reel',
  'reels',
  'tv',
  'stories',
  'explore',
  'accounts',
  'direct',
  'about',
  'legal',
  'developer',
  'developers',
  'share',
  's',
  'api',
  'graphql',
  'privacy',
  'terms',
  'press',
  'jobs',
  'blog',
  'directory',
]);

const USERNAME_REGEX = /^[A-Za-z0-9._]{1,30}$/;

// Fast in-memory TTL cache for repeat/recent lookups (5 minutes, max 300 entries)
const EXTRACTION_CACHE_TTL_MS = 5 * 60 * 1000;
const EXTRACTION_CACHE_MAX = 300;
const extractionCache = new Map<string, { expiresAt: number; result: ExtractionResult }>();

function getCachedExtraction(key: string): ExtractionResult | null {
  const entry = extractionCache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    extractionCache.delete(key);
    return null;
  }
  return entry.result;
}

function setCachedExtraction(key: string, result: ExtractionResult): void {
  if (extractionCache.size >= EXTRACTION_CACHE_MAX) {
    const firstKey = extractionCache.keys().next().value;
    if (firstKey) extractionCache.delete(firstKey);
  }
  extractionCache.set(key, {
    expiresAt: Date.now() + EXTRACTION_CACHE_TTL_MS,
    result,
  });
}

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

export function isAllowedPlatformHost(hostname: string): boolean {
  return isAllowedInstagramHost(hostname);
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
            if (isAllowedInstagramHost(unwrapped.hostname) && parseInstagramPath(unwrapped)) {
              return unwrapped;
            }
          } catch {
            // Ignore malformed next param
          }
        }
      }

      current = nextUrl;
      if (parseInstagramPath(current)) {
        return current;
      }
      continue;
    }
    break;
  }
  return current;
}

export type ParsedTarget =
  | { kind: 'ig_post'; shortcode: string; contentType: 'p' | 'reel' | 'tv'; postUrl: string; cacheKey: string }
  | { kind: 'ig_story'; username: string; storyId?: string; postUrl: string; cacheKey: string }
  | { kind: 'ig_highlight'; highlightId: string; storyId?: string; postUrl: string; cacheKey: string };

function extractStoryMediaId(parsed: URL): string | undefined {
  const raw = parsed.searchParams.get('story_media_id');
  if (!raw) return undefined;
  const match = raw.match(/^([0-9]{5,30})(?:_|$)/);
  return match?.[1];
}

function decodeHighlightShareSlug(slug: string): string | null {
  try {
    const normalized = slug.replace(/-/g, '+').replace(/_/g, '/');
    const pad = normalized.length % 4 === 0 ? '' : '='.repeat(4 - (normalized.length % 4));
    const decoded = Buffer.from(normalized + pad, 'base64').toString('utf8');
    const match = decoded.match(/^highlight:([0-9]{5,30})$/);
    return match?.[1] ?? null;
  } catch {
    return null;
  }
}

function parseInstagramPath(parsed: URL): ParsedTarget | null {
  const segments = parsed.pathname.split('/').filter(Boolean);
  const extracted = extractShortcodeFromPath(parsed.pathname);
  if (extracted) {
    const postUrl = `https://www.instagram.com/${extracted.contentType}/${extracted.shortcode}/`;
    return {
      kind: 'ig_post',
      shortcode: extracted.shortcode,
      contentType: extracted.contentType,
      postUrl,
      cacheKey: `ig_post:${extracted.shortcode}`,
    };
  }

  const queryStoryId = extractStoryMediaId(parsed);

  // Highlights: /stories/highlights/{id}/ or /highlights/{id}/
  if (
    segments.length >= 3 &&
    segments[0].toLowerCase() === 'stories' &&
    segments[1].toLowerCase() === 'highlights' &&
    /^[0-9]{5,30}$/.test(segments[2])
  ) {
    const highlightId = segments[2];
    return {
      kind: 'ig_highlight',
      highlightId,
      storyId: queryStoryId,
      postUrl: `https://www.instagram.com/stories/highlights/${highlightId}/`,
      cacheKey: `ig_highlight:${highlightId}`,
    };
  }

  if (
    segments.length >= 2 &&
    segments[0].toLowerCase() === 'highlights' &&
    /^[0-9]{5,30}$/.test(segments[1])
  ) {
    const highlightId = segments[1];
    return {
      kind: 'ig_highlight',
      highlightId,
      storyId: queryStoryId,
      postUrl: `https://www.instagram.com/stories/highlights/${highlightId}/`,
      cacheKey: `ig_highlight:${highlightId}`,
    };
  }

  // Highlight share links: /s/{base64("highlight:{id}")}
  if (segments.length >= 2 && segments[0].toLowerCase() === 's') {
    const highlightId = decodeHighlightShareSlug(segments[1]);
    if (highlightId) {
      return {
        kind: 'ig_highlight',
        highlightId,
        storyId: queryStoryId,
        postUrl: `https://www.instagram.com/stories/highlights/${highlightId}/`,
        cacheKey: `ig_highlight:${highlightId}`,
      };
    }
  }

  // Stories: /stories/{username}/{storyId?}
  if (segments.length >= 2 && segments[0].toLowerCase() === 'stories') {
    const username = segments[1];
    const storyId =
      (segments[2] && /^[0-9]{5,30}$/.test(segments[2]) ? segments[2] : undefined) || queryStoryId;
    if (USERNAME_REGEX.test(username) && username.toLowerCase() !== 'highlights') {
      const postUrl = storyId
        ? `https://www.instagram.com/stories/${username}/${storyId}/`
        : `https://www.instagram.com/stories/${username}/`;
      return {
        kind: 'ig_story',
        username,
        storyId,
        postUrl,
        cacheKey: `ig_story:${username.toLowerCase()}:${storyId || 'latest'}`,
      };
    }
  }

  return null;
}

export async function parseUniversalInputUrl(rawInput: string): Promise<ParsedTarget> {
  const trimmed = rawInput.trim();
  if (!trimmed || trimmed.length > 2048) {
    throw new ExtractionError('INVALID_URL', 'Please paste a valid Instagram URL.', 400);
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
    throw new ExtractionError('INVALID_URL', 'Only HTTP and HTTPS links are supported.', 400);
  }

  if (parsed.username || parsed.password) {
    throw new ExtractionError('INVALID_URL', 'URLs with embedded credentials are not allowed.', 400);
  }

  parsed.protocol = 'https:';

  if (!isAllowedInstagramHost(parsed.hostname)) {
    throw new ExtractionError(
      'INVALID_URL',
      'Please enter an Instagram link (instagram.com or instagr.am).',
      400
    );
  }

  let target = parseInstagramPath(parsed);

  // Resolve /share/... and /s/... short links safely within Instagram
  const lowerPath = parsed.pathname.toLowerCase();
  if (!target && (lowerPath.includes('/share/') || lowerPath.startsWith('/s/'))) {
    const resolved = await resolveShareLink(parsed);
    target = parseInstagramPath(resolved);
  }

  if (!target) {
    throw new ExtractionError(
      'UNSUPPORTED_URL',
      'Could not find a supported Instagram Post, Reel, Story, or Highlight in that URL.',
      400
    );
  }

  return target;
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

function inferPostContentKind(
  contentType: 'p' | 'reel' | 'tv',
  media: MediaItem[]
): ExtractionContentKind {
  if (contentType === 'reel') return 'reel';
  if (media.length > 1) return 'carousel';
  if (media[0]?.type === 'video') return 'video';
  return 'photo';
}

function extractMediaArraysFromJsonPayload(
  html: string,
  idPrefix: string
): { media: MediaItem[]; authorUsername?: string; caption?: string } {
  const media: MediaItem[] = [];
  const scriptMatches = html.matchAll(
    /<script[^>]*type=["']application\/json["'][^>]*>([\s\S]*?)<\/script>/gi
  );

  let authorUsername: string | undefined;
  let caption: string | undefined;

  const visit = (node: unknown, depth: number) => {
    if (!node || typeof node !== 'object' || depth > 18) return;
    if (Array.isArray(node)) {
      for (const el of node) visit(el, depth + 1);
      return;
    }
    const obj = node as Record<string, unknown>;

    if (!authorUsername && typeof (obj.user as { username?: unknown } | undefined)?.username === 'string') {
      authorUsername = (obj.user as { username: string }).username;
    }
    if (!caption && typeof (obj.caption as { text?: unknown } | undefined)?.text === 'string') {
      caption = (obj.caption as { text: string }).text.slice(0, 320);
    }

    const videoVersions = obj.video_versions as PolarisCandidate[] | undefined;
    const imageCandidates = (obj.image_versions2 as { candidates?: PolarisCandidate[] } | undefined)
      ?.candidates;

    if (Array.isArray(videoVersions) && videoVersions.length > 0) {
      const bestVideo = pickBestPolarisVideo(videoVersions);
      const bestImage = pickBestPolarisImage(imageCandidates);
      if (bestVideo?.url) {
        const videoUrl = unescapeUrlString(bestVideo.url);
        const thumbUrl = bestImage?.url ? unescapeUrlString(bestImage.url) : videoUrl;
        media.push({
          id: `${idPrefix}_v_${media.length + 1}`,
          type: 'video',
          url: videoUrl,
          thumbnailUrl: thumbUrl,
          width: bestVideo.width,
          height: bestVideo.height,
          durationSec: typeof obj.video_duration === 'number' ? Math.round(obj.video_duration) : undefined,
          filename: sanitizeFilename(`reelsnap_${idPrefix}_${media.length + 1}.mp4`),
        });
        return;
      }
    }

    if (Array.isArray(imageCandidates) && imageCandidates.length > 0 && !obj.carousel_media) {
      const bestImage = pickBestPolarisImage(imageCandidates);
      if (bestImage?.url) {
        const imgUrl = unescapeUrlString(bestImage.url);
        media.push({
          id: `${idPrefix}_i_${media.length + 1}`,
          type: 'image',
          url: imgUrl,
          thumbnailUrl: imgUrl,
          width: bestImage.width,
          height: bestImage.height,
          filename: sanitizeFilename(`reelsnap_${idPrefix}_${media.length + 1}.jpg`),
        });
        return;
      }
    }

    for (const [key, val] of Object.entries(obj)) {
      if (key === 'cover_media' || key === 'cropped_image_version' || key === 'user' || key === 'owner') {
        continue;
      }
      visit(val, depth + 1);
    }
  };

  for (const match of scriptMatches) {
    const body = match[1];
    if (!body || (!body.includes('video_versions') && !body.includes('image_versions2'))) continue;
    try {
      visit(JSON.parse(body), 0);
    } catch {
      // Skip unparseable script blocks
    }
  }

  return {
    media: deduplicateMedia(media),
    authorUsername,
    caption,
  };
}

type InstagramSessionConfig = {
  cookieHeader: string;
  csrfToken?: string;
  dsUserId?: string;
};

function getCookiePart(cookieStr: string, name: string): string | undefined {
  const match = cookieStr.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  return match?.[1]?.trim();
}

function getInstagramSessionConfig(): InstagramSessionConfig | null {
  const rawCookie = process.env.INSTAGRAM_COOKIE?.trim();
  if (rawCookie) {
    const sessionVal = getCookiePart(rawCookie, 'sessionid');
    if (sessionVal) {
      return {
        cookieHeader: rawCookie,
        csrfToken: getCookiePart(rawCookie, 'csrftoken'),
        dsUserId: getCookiePart(rawCookie, 'ds_user_id'),
      };
    }
  }

  const rawSession = process.env.INSTAGRAM_SESSION_ID?.trim();
  if (!rawSession) return null;

  const sessionId = rawSession.replace(/^sessionid=/i, '').split(';')[0].trim();
  if (!sessionId) return null;

  const dsMatch = decodeURIComponent(sessionId).match(/^(\d{4,20}):/);
  const dsUserId = dsMatch?.[1];
  const cookieHeader = dsUserId
    ? `sessionid=${sessionId}; ds_user_id=${dsUserId}`
    : `sessionid=${sessionId}`;

  return {
    cookieHeader,
    dsUserId,
  };
}

function mergeCookieHeader(baseCookie: string, setCookieHeaders: string[]): { cookieHeader: string; csrfToken?: string } {
  const jar = new Map<string, string>();
  for (const part of baseCookie.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    if (k && v) jar.set(k, v);
  }
  for (const header of setCookieHeaders) {
    const first = header.split(';')[0];
    const idx = first.indexOf('=');
    if (idx === -1) continue;
    const k = first.slice(0, idx).trim();
    const v = first.slice(idx + 1).trim();
    if (k && v) jar.set(k, v);
  }
  const cookieHeader = Array.from(jar.entries())
    .map(([k, v]) => `${k}=${v}`)
    .join('; ');
  return { cookieHeader, csrfToken: jar.get('csrftoken') };
}

function extractMediaFromReelObject(
  reel: Record<string, unknown>,
  kind: 'story' | 'highlight',
  idKey: string,
  targetStoryId?: string
): {
  media: MediaItem[];
  authorUsername?: string;
  authorName?: string;
  caption?: string;
} {
  const user = (reel.user || reel.owner) as { username?: unknown; full_name?: unknown } | undefined;
  const authorUsername = typeof user?.username === 'string' ? user.username : undefined;
  const authorName = typeof user?.full_name === 'string' ? user.full_name : undefined;
  const highlightTitle = typeof reel.title === 'string' && reel.title.trim() ? reel.title.trim() : undefined;

  const rawItems = Array.isArray(reel.items) ? (reel.items as Array<Record<string, unknown>>) : [];
  if (rawItems.length === 0) {
    return { media: [], authorUsername, authorName, caption: highlightTitle };
  }

  // If a specific story_media_id / storyId was in the URL, place that item first while preserving all slides
  const orderedItems = targetStoryId
    ? [
        ...rawItems.filter((item) => String(item.pk || item.id || '').split('_')[0] === targetStoryId),
        ...rawItems.filter((item) => String(item.pk || item.id || '').split('_')[0] !== targetStoryId),
      ]
    : rawItems;

  const media: MediaItem[] = [];
  let caption = highlightTitle;

  orderedItems.forEach((item, idx) => {
    if (!caption && typeof (item.caption as { text?: unknown } | undefined)?.text === 'string') {
      caption = (item.caption as { text: string }).text.slice(0, 320);
    }

    const videoVersions = item.video_versions as PolarisCandidate[] | undefined;
    const imageCandidates = (item.image_versions2 as { candidates?: PolarisCandidate[] } | undefined)?.candidates;
    const bestVideo = pickBestPolarisVideo(videoVersions);
    const bestImage = pickBestPolarisImage(imageCandidates);
    const origWidth = typeof item.original_width === 'number' ? item.original_width : undefined;
    const origHeight = typeof item.original_height === 'number' ? item.original_height : undefined;
    const itemId = String(item.pk || item.id || idx + 1).split('_')[0];

    if (bestVideo?.url) {
      const videoUrl = unescapeUrlString(bestVideo.url);
      const thumbUrl = bestImage?.url ? unescapeUrlString(bestImage.url) : videoUrl;
      media.push({
        id: `${kind}_${idKey}_${itemId}_${idx + 1}`,
        type: 'video',
        url: videoUrl,
        thumbnailUrl: thumbUrl,
        width: bestVideo.width || origWidth,
        height: bestVideo.height || origHeight,
        durationSec: typeof item.video_duration === 'number' ? Math.round(item.video_duration) : undefined,
        filename: sanitizeFilename(`reelsnap_${kind}_${idKey}_${idx + 1}.mp4`),
      });
    } else if (bestImage?.url) {
      const imgUrl = unescapeUrlString(bestImage.url);
      media.push({
        id: `${kind}_${idKey}_${itemId}_${idx + 1}`,
        type: 'image',
        url: imgUrl,
        thumbnailUrl: imgUrl,
        width: origWidth || bestImage.width,
        height: origHeight || bestImage.height,
        filename: sanitizeFilename(`reelsnap_${kind}_${idKey}_${idx + 1}.jpg`),
      });
    }
  });

  return {
    media: deduplicateMedia(media),
    authorUsername,
    authorName,
    caption: caption?.slice(0, 320),
  };
}

function findReelObjectInUnknown(root: unknown, depth = 0): Record<string, unknown> | null {
  if (!root || typeof root !== 'object' || depth > 16) return null;
  if (Array.isArray(root)) {
    for (const entry of root) {
      const hit = findReelObjectInUnknown(entry, depth + 1);
      if (hit) return hit;
    }
    return null;
  }

  const obj = root as Record<string, unknown>;
  if (Array.isArray(obj.items) && obj.items.length > 0) {
    const first = obj.items[0] as Record<string, unknown> | undefined;
    if (first && (Array.isArray(first.video_versions) || first.image_versions2)) {
      return obj;
    }
  }

  for (const val of Object.values(obj)) {
    const hit = findReelObjectInUnknown(val, depth + 1);
    if (hit) return hit;
  }
  return null;
}

function findReelsMediaInHtml(html: string): Record<string, unknown> | null {
  const scriptMatches = html.matchAll(
    /<script[^>]*type=["']application\/json["'][^>]*>([\s\S]*?)<\/script>/gi
  );
  for (const match of scriptMatches) {
    const body = match[1];
    if (!body || (!body.includes('reels_media') && !body.includes('xdt_api__v1__feed__reels_media'))) {
      continue;
    }
    try {
      const parsed = JSON.parse(body);
      const reel = findReelObjectInUnknown(parsed);
      if (reel) return reel;
    } catch {
      // Skip malformed script JSON
    }
  }
  return null;
}

async function resolveInstagramUserId(
  username: string,
  session: InstagramSessionConfig | null
): Promise<string | null> {
  const apiPromise = (async (): Promise<string | null> => {
    try {
      const headers: Record<string, string> = {
        'User-Agent': BROWSER_USER_AGENT,
        'X-IG-App-ID': '936619743392459',
        Referer: `https://www.instagram.com/${username}/`,
        Accept: 'application/json',
      };
      if (session) {
        headers.Cookie = session.cookieHeader;
        if (session.csrfToken) headers['X-CSRFToken'] = session.csrfToken;
      }
      const resp = await fetchWithTimeout(
        `https://www.instagram.com/api/v1/users/web_profile_info/?username=${encodeURIComponent(username)}`,
        { method: 'GET', headers },
        7500
      );
      const ct = resp.headers.get('content-type') || '';
      if (resp.status === 404 && ct.includes('json')) {
        throw new ExtractionError('NOT_FOUND', `Instagram account @${username} was not found.`, 404);
      }
      if (resp.ok && ct.includes('json')) {
        const json = (await resp.json()) as { data?: { user?: { id?: string } } };
        if (typeof json?.data?.user?.id === 'string' && /^\d+$/.test(json.data.user.id)) {
          return json.data.user.id;
        }
      }
    } catch (err) {
      if (err instanceof ExtractionError) throw err;
    }
    return null;
  })();

  const htmlPromise = (async (): Promise<string | null> => {
    const profileUrl = `https://www.instagram.com/${encodeURIComponent(username)}/`;
    for (const ua of [GOOGLEBOT_USER_AGENT, EMBED_USER_AGENTS[0]]) {
      try {
        const resp = await fetchWithTimeout(
          profileUrl,
          {
            method: 'GET',
            headers: {
              'User-Agent': ua,
              Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
              'Accept-Language': 'en-US,en;q=0.9',
            },
          },
          14000
        );
        if (resp.status === 404) {
          throw new ExtractionError('NOT_FOUND', `Instagram account @${username} was not found.`, 404);
        }
        if (!resp.ok) continue;
        const html = await resp.text();
        const idMatch =
          html.match(/"profile_id"\s*:\s*"(\d{4,20})"/) ||
          html.match(/"target_id"\s*:\s*"(\d{4,20})"/) ||
          html.match(/"user_id"\s*:\s*"(\d{4,20})"/);
        if (idMatch?.[1]) {
          return idMatch[1];
        }
      } catch (err) {
        if (err instanceof ExtractionError) throw err;
      }
    }
    return null;
  })();

  const [apiSettled, htmlSettled] = await Promise.allSettled([apiPromise, htmlPromise]);
  if (apiSettled.status === 'fulfilled' && apiSettled.value) return apiSettled.value;
  if (htmlSettled.status === 'fulfilled' && htmlSettled.value) return htmlSettled.value;
  if (apiSettled.status === 'rejected' && apiSettled.reason instanceof ExtractionError) {
    throw apiSettled.reason;
  }
  if (htmlSettled.status === 'rejected' && htmlSettled.reason instanceof ExtractionError) {
    throw htmlSettled.reason;
  }

  return null;
}

// Cache dynamically discovered Relay doc_id and bootstrapped session tokens
let cachedStandaloneStoriesDocId: string | null = null;
const DEFAULT_STANDALONE_STORIES_DOC_IDS = ['39989351314045574'];
const SESSION_TOKEN_CACHE_TTL_MS = 5 * 60 * 1000;
const sessionTokenCache = new Map<
  string,
  { expiresAt: number; cookieHeader: string; csrfToken: string; lsdToken: string; dtsgToken: string }
>();

async function discoverStandaloneStoriesDocId(html: string): Promise<string | null> {
  const jsUrls = Array.from(
    new Set(
      Array.from(
        html.matchAll(/https:\/\/static\.cdninstagram\.com\/rsrc\.php\/[^"'\s]+\.js[^"'\s]*/g),
        (m) => m[0]
      )
    )
  ).slice(0, 15);

  for (const jsUrl of jsUrls) {
    try {
      const resp = await fetchWithTimeout(jsUrl, { method: 'GET' }, 5000);
      if (!resp.ok) continue;
      const js = await resp.text();
      const idx = js.indexOf('PolarisStoriesV3ReelPageStandaloneQuery_instagramRelayOperation');
      if (idx === -1) continue;
      const snippet = js.slice(idx, idx + 220);
      const docMatch = snippet.match(/exports\s*=\s*"(\d{10,24})"/);
      if (docMatch?.[1]) {
        cachedStandaloneStoriesDocId = docMatch[1];
        return docMatch[1];
      }
    } catch {
      // Try next bundle
    }
  }
  return null;
}

async function fetchAuthenticatedStoryOrHighlight(
  kind: 'story' | 'highlight',
  idKey: string,
  reelId: string,
  postUrl: string,
  session: InstagramSessionConfig,
  username?: string,
  targetStoryId?: string
): Promise<ExtractionResult> {
  let cookieHeader = session.cookieHeader;
  let csrfToken = session.csrfToken || '';
  let lsdToken = 'AVqbxe3J_YA';
  let dtsgToken = '';
  let bootstrapHtml = '';
  let sessionRejected = false;

  const cachedTokens = sessionTokenCache.get(session.cookieHeader);
  if (cachedTokens && Date.now() < cachedTokens.expiresAt) {
    cookieHeader = cachedTokens.cookieHeader;
    csrfToken = cachedTokens.csrfToken;
    lsdToken = cachedTokens.lsdToken;
    dtsgToken = cachedTokens.dtsgToken;
  }

  const absorbBootstrapResponse = async (resp: Response) => {
    const setCookies = resp.headers.getSetCookie?.() || [];
    if (setCookies.length > 0) {
      const merged = mergeCookieHeader(cookieHeader, setCookies);
      cookieHeader = merged.cookieHeader;
      if (merged.csrfToken) csrfToken = merged.csrfToken;
    }

    if (resp.url.includes('/accounts/login')) {
      sessionRejected = true;
      return;
    }
    if (!resp.ok) return;

    const html = await resp.text();
    if (!bootstrapHtml) bootstrapHtml = html;

    const lsdMatch = html.match(/"LSD",\[\],\{"token":"([^"]+)"\}/);
    if (lsdMatch?.[1]) lsdToken = lsdMatch[1];

    const dtsgMatch =
      html.match(/"DTSGInitialData",\[\],\{"token":"([^"]+)"\}/) ||
      html.match(/"dtsg"\s*:\s*\{"token"\s*:\s*"([^"]+)"/);
    if (dtsgMatch?.[1]) dtsgToken = dtsgMatch[1];

    if (html.includes('PolarisStoriesV3ReelPageStandaloneQuery')) {
      bootstrapHtml = html;
    }

    const ssrReel = findReelsMediaInHtml(html);
    if (ssrReel) {
      const extracted = extractMediaFromReelObject(ssrReel, kind, idKey, targetStoryId);
      if (extracted.media.length > 0) {
        return {
          shortcode: idKey,
          postUrl,
          contentKind: kind,
          authorUsername: extracted.authorUsername || username,
          authorName: extracted.authorName,
          caption: extracted.caption,
          media: extracted.media,
          sourceMethod: 'page' as const,
          fetchedAt: new Date().toISOString(),
        };
      }
    }
    return undefined;
  };

  // Bootstrap tokens (csrftoken, mid, lsd, fb_dtsg) from target page and root page if needed
  for (const bootUrl of [postUrl, 'https://www.instagram.com/']) {
    if (csrfToken && dtsgToken) break;
    try {
      const bootResp = await fetchWithTimeout(
        bootUrl,
        {
          method: 'GET',
          headers: {
            'User-Agent': BROWSER_USER_AGENT,
            Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Accept-Language': 'en-US,en;q=0.9',
            Cookie: cookieHeader,
          },
        },
        10000
      );
      const ssrResult = await absorbBootstrapResponse(bootResp);
      if (ssrResult) return ssrResult;
    } catch {
      // Continue to API queries
    }
  }

  if (csrfToken && dtsgToken) {
    sessionTokenCache.set(session.cookieHeader, {
      expiresAt: Date.now() + SESSION_TOKEN_CACHE_TTL_MS,
      cookieHeader,
      csrfToken,
      lsdToken,
      dtsgToken,
    });
  }

  const apiHeaders: Record<string, string> = {
    'User-Agent': BROWSER_USER_AGENT,
    'X-IG-App-ID': '936619743392459',
    'X-FB-LSD': lsdToken,
    'X-ASBD-ID': '129477',
    'X-Requested-With': 'XMLHttpRequest',
    'Sec-Fetch-Site': 'same-origin',
    'Sec-Fetch-Mode': 'cors',
    'Sec-Fetch-Dest': 'empty',
    Cookie: cookieHeader,
    Origin: 'https://www.instagram.com',
    Referer: postUrl,
    Accept: '*/*',
  };
  if (csrfToken) apiHeaders['X-CSRFToken'] = csrfToken;

  let sawEmptyReelOk = false;

  const queryStandaloneGraphql = async (docId: string): Promise<ExtractionResult | 'retry' | null> => {
    const body = new URLSearchParams({
      av: session.dsUserId || '0',
      __d: 'www',
      __user: '0',
      __a: '1',
      lsd: lsdToken,
      fb_api_caller_class: 'RelayModern',
      fb_api_req_friendly_name: 'PolarisStoriesV3ReelPageStandaloneQuery',
      variables: JSON.stringify({
        reel_ids_arr: [reelId],
        __relay_internal__pv__PolarisCommunityNoteStoriesLabelEnabledrelayprovider: false,
      }),
      doc_id: docId,
    });
    if (dtsgToken) body.set('fb_dtsg', dtsgToken);

    const resp = await fetchWithTimeout(
      'https://www.instagram.com/api/graphql',
      {
        method: 'POST',
        headers: {
          ...apiHeaders,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: body.toString(),
      },
      10000
    );

    if (resp.status === 429) {
      throw new ExtractionError('RATE_LIMITED', 'Instagram rate-limited requests. Please wait a moment.', 429);
    }
    if (resp.status === 401 || resp.status === 403) {
      sessionRejected = true;
      return null;
    }
    if (!resp.ok) return 'retry';

    const rawText = (await resp.text()).trim();
    if (!rawText || rawText.startsWith('<')) return 'retry';

    let json: {
      require_login?: boolean;
      errors?: Array<{ message?: string }>;
      data?: {
        xdt_api__v1__feed__reels_media?: {
          reels_media?: Array<Record<string, unknown>>;
        } | null;
      };
    };
    try {
      json = JSON.parse(rawText.replace(/^for\s*\(\s*;\s*;\s*\)\s*;\s*/, ''));
    } catch {
      return 'retry';
    }

    if (json.require_login) {
      sessionRejected = true;
      return null;
    }

    const reelsMedia = json.data?.xdt_api__v1__feed__reels_media?.reels_media;
    if (Array.isArray(reelsMedia)) {
      if (reelsMedia.length === 0) {
        sawEmptyReelOk = true;
        return null;
      }
      const extracted = extractMediaFromReelObject(reelsMedia[0], kind, idKey, targetStoryId);
      if (extracted.media.length > 0) {
        return {
          shortcode: idKey,
          postUrl,
          contentKind: kind,
          authorUsername: extracted.authorUsername || username,
          authorName: extracted.authorName,
          caption: extracted.caption,
          media: extracted.media,
          sourceMethod: 'graphql',
          fetchedAt: new Date().toISOString(),
        };
      }
      sawEmptyReelOk = true;
      return null;
    }

    return 'retry';
  };

  // 1. Authenticated Web GraphQL (/api/graphql with fb_dtsg + PolarisStoriesV3ReelPageStandaloneQuery)
  const docIdsToTry = Array.from(
    new Set([
      ...(cachedStandaloneStoriesDocId ? [cachedStandaloneStoriesDocId] : []),
      ...DEFAULT_STANDALONE_STORIES_DOC_IDS,
    ])
  );

  let shouldDiscoverDocId = false;
  for (const docId of docIdsToTry) {
    try {
      const outcome = await queryStandaloneGraphql(docId);
      if (outcome && outcome !== 'retry') return outcome;
      if (outcome === 'retry') shouldDiscoverDocId = true;
    } catch (err) {
      if (err instanceof ExtractionError) throw err;
    }
  }

  // Self-heal if Instagram rotated PolarisStoriesV3ReelPageStandaloneQuery doc_id
  if (shouldDiscoverDocId && !sessionRejected && bootstrapHtml) {
    try {
      const freshDocId = await discoverStandaloneStoriesDocId(bootstrapHtml);
      if (freshDocId && !docIdsToTry.includes(freshDocId)) {
        const outcome = await queryStandaloneGraphql(freshDocId);
        if (outcome && outcome !== 'retry') return outcome;
      }
    } catch (err) {
      if (err instanceof ExtractionError) throw err;
    }
  }

  // 2. Fallback REST reels_media endpoints
  const restEndpoints = [
    `https://www.instagram.com/api/v1/feed/reels_media/?reel_ids=${encodeURIComponent(reelId)}`,
    `https://i.instagram.com/api/v1/feed/reels_media/?reel_ids=${encodeURIComponent(reelId)}`,
  ];

  for (const endpoint of restEndpoints) {
    try {
      const resp = await fetchWithTimeout(endpoint, { method: 'GET', headers: apiHeaders }, 9000);
      if (resp.status === 429) {
        throw new ExtractionError('RATE_LIMITED', 'Instagram rate-limited requests. Please wait a moment.', 429);
      }
      if (resp.status === 401 || resp.status === 403) {
        sessionRejected = true;
        continue;
      }
      if (!resp.ok) continue;

      const rawText = (await resp.text()).trim();
      if (!rawText || rawText.startsWith('<')) continue;

      let json: {
        require_login?: boolean;
        reels_media?: Array<Record<string, unknown>>;
        reels?: Record<string, Record<string, unknown>>;
      };
      try {
        json = JSON.parse(rawText.replace(/^for\s*\(\s*;\s*;\s*\)\s*;\s*/, ''));
      } catch {
        continue;
      }

      if (json.require_login) {
        sessionRejected = true;
        continue;
      }

      const reel =
        json.reels_media?.[0] ||
        json.reels?.[reelId] ||
        (json.reels ? Object.values(json.reels)[0] : undefined);

      if (reel) {
        const extracted = extractMediaFromReelObject(reel, kind, idKey, targetStoryId);
        if (extracted.media.length > 0) {
          return {
            shortcode: idKey,
            postUrl,
            contentKind: kind,
            authorUsername: extracted.authorUsername || username,
            authorName: extracted.authorName,
            caption: extracted.caption,
            media: extracted.media,
            sourceMethod: 'graphql',
            fetchedAt: new Date().toISOString(),
          };
        }
        sawEmptyReelOk = true;
      }
    } catch (err) {
      if (err instanceof ExtractionError) throw err;
    }
  }

  if (sessionRejected) {
    throw new ExtractionError(
      'PRIVATE_OR_LOGIN_REQUIRED',
      'Instagram rejected or expired the configured INSTAGRAM_SESSION_ID cookie. Refresh it and try again.',
      403
    );
  }

  if (sawEmptyReelOk) {
    throw new ExtractionError(
      'NOT_FOUND',
      kind === 'story'
        ? 'No active Story items were found for this account (the Story may have expired, or the account is private).'
        : 'This Highlight was not found, has no items, or belongs to a private account.',
      404
    );
  }

  throw new ExtractionError(
    'EXTRACTION_FAILED',
    'Could not load Story or Highlight items from Instagram right now. Please try again shortly.',
    422
  );
}

async function extractInstagramStoryOrHighlight(
  kind: 'story' | 'highlight',
  idKey: string,
  postUrl: string,
  username?: string,
  targetStoryId?: string
): Promise<ExtractionResult> {
  const session = getInstagramSessionConfig();

  // When a server-side Instagram session cookie is configured, fetch the actual Story/Highlight slides
  if (session) {
    let reelId: string | null = null;
    if (kind === 'highlight') {
      reelId = `highlight:${idKey}`;
    } else if (username) {
      const userId = await resolveInstagramUserId(username, session);
      if (!userId) {
        throw new ExtractionError(
          'NOT_FOUND',
          `Could not resolve Instagram account @${username}. Check the username and try again.`,
          404
        );
      }
      reelId = userId;
    }

    if (reelId) {
      return fetchAuthenticatedStoryOrHighlight(
        kind,
        idKey,
        reelId,
        postUrl,
        session,
        username,
        targetStoryId
      );
    }
  }

  // Anonymous fallback: only accept actual media arrays or og:video from SSR HTML.
  // Never fall back to og:image on /stories/ or /stories/highlights/ because Instagram sets
  // og:image to the profile picture or highlight cover/theme image, not the story slides.
  for (const ua of [GOOGLEBOT_USER_AGENT, PAGE_META_USER_AGENT, EMBED_USER_AGENTS[0]]) {
    try {
      const resp = await fetchWithTimeout(
        postUrl,
        {
          method: 'GET',
          headers: {
            'User-Agent': ua,
            Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Accept-Language': 'en-US,en;q=0.9',
          },
        },
        8000
      );

      if (resp.status === 404) {
        throw new ExtractionError('NOT_FOUND', 'This Story or Highlight was not found or has expired.', 404);
      }
      if (resp.status === 429) {
        throw new ExtractionError('RATE_LIMITED', 'Instagram rate-limited public requests. Please wait a moment.', 429);
      }
      if (resp.url.includes('/accounts/login')) {
        continue;
      }
      if (!resp.ok) continue;

      const html = await resp.text();
      const ssrReel = findReelsMediaInHtml(html);
      if (ssrReel) {
        const extracted = extractMediaFromReelObject(ssrReel, kind, idKey, targetStoryId);
        if (extracted.media.length > 0) {
          return {
            shortcode: idKey,
            postUrl,
            contentKind: kind,
            authorUsername: extracted.authorUsername || username,
            authorName: extracted.authorName,
            caption: extracted.caption,
            media: extracted.media,
            sourceMethod: 'page',
            fetchedAt: new Date().toISOString(),
          };
        }
      }

      const jsonExtracted = extractMediaArraysFromJsonPayload(html, `${kind}_${idKey}`);
      if (jsonExtracted.media.length > 0) {
        return {
          shortcode: idKey,
          postUrl,
          contentKind: kind,
          authorUsername: jsonExtracted.authorUsername || username,
          caption: jsonExtracted.caption,
          media: jsonExtracted.media,
          sourceMethod: 'page',
          fetchedAt: new Date().toISOString(),
        };
      }

      const ogVideo = getMetaTag(html, 'og:video:secure_url') || getMetaTag(html, 'og:video');
      const ogImage = getMetaTag(html, 'og:image');
      const ogDesc = getMetaTag(html, 'og:description');

      if (ogVideo && isAllowedMediaCdnUrl(ogVideo)) {
        const deduped = deduplicateMedia([
          {
            id: `${kind}_${idKey}_v`,
            type: 'video',
            url: ogVideo,
            thumbnailUrl: ogImage && isAllowedMediaCdnUrl(ogImage) ? ogImage : ogVideo,
            filename: sanitizeFilename(`reelsnap_${kind}_${idKey}.mp4`),
          },
        ]);
        if (deduped.length > 0) {
          return {
            shortcode: idKey,
            postUrl,
            contentKind: kind,
            authorUsername: username,
            caption: ogDesc?.slice(0, 320),
            media: deduped,
            sourceMethod: 'page',
            fetchedAt: new Date().toISOString(),
          };
        }
      }
    } catch (err) {
      if (err instanceof ExtractionError) throw err;
    }
  }

  throw new ExtractionError(
    'PRIVATE_OR_LOGIN_REQUIRED',
    'Instagram does not serve Story or Highlight slides to logged-out requests (only the profile avatar or highlight cover is exposed publicly). Set INSTAGRAM_SESSION_ID on the server to download public Stories and Highlights.',
    403
  );
}

async function extractInstagramPostFast(
  shortcode: string,
  contentType: 'p' | 'reel' | 'tv',
  postUrl: string
): Promise<ExtractionResult> {
  // Run Embed + Googlebot SSR concurrently for significantly faster turnaround
  const [embedSettled, pageSettled] = await Promise.allSettled([
    tryEmbedExtraction(shortcode, contentType, postUrl),
    tryPageMetaExtraction(shortcode, postUrl, false),
  ]);

  const pageResult = pageSettled.status === 'fulfilled' ? pageSettled.value : null;
  const embedOutcome =
    embedSettled.status === 'fulfilled'
      ? embedSettled.value
      : { result: null, fallbackImageResult: null, brokenEmbed: false };

  // Prefer full Polaris SSR or structured Embed that includes video for Reels
  if (pageResult) {
    return {
      ...pageResult,
      contentKind: inferPostContentKind(contentType, pageResult.media),
    };
  }

  if (embedOutcome.result) {
    const hasVideo = embedOutcome.result.media.some((item) => item.type === 'video');
    if (contentType !== 'reel' || hasVideo) {
      return {
        ...embedOutcome.result,
        contentKind: inferPostContentKind(contentType, embedOutcome.result.media),
      };
    }
  }

  // Fallback to GraphQL + OpenGraph meta in parallel
  const [gqlSettled, ogSettled] = await Promise.allSettled([
    tryGraphqlExtraction(shortcode, postUrl),
    !embedOutcome.fallbackImageResult && !embedOutcome.result
      ? tryPageMetaExtraction(shortcode, postUrl, true)
      : Promise.resolve(null),
  ]);

  if (gqlSettled.status === 'fulfilled' && gqlSettled.value) {
    return {
      ...gqlSettled.value,
      contentKind: inferPostContentKind(contentType, gqlSettled.value.media),
    };
  }

  if (ogSettled.status === 'fulfilled' && ogSettled.value) {
    return {
      ...ogSettled.value,
      contentKind: inferPostContentKind(contentType, ogSettled.value.media),
    };
  }

  if (embedOutcome.result) {
    return {
      ...embedOutcome.result,
      contentKind: inferPostContentKind(contentType, embedOutcome.result.media),
    };
  }

  if (embedOutcome.fallbackImageResult) {
    return {
      ...embedOutcome.fallbackImageResult,
      contentKind: inferPostContentKind(contentType, embedOutcome.fallbackImageResult.media),
    };
  }

  if (embedSettled.status === 'rejected' && embedSettled.reason instanceof ExtractionError) {
    throw embedSettled.reason;
  }
  if (pageSettled.status === 'rejected' && pageSettled.reason instanceof ExtractionError) {
    throw pageSettled.reason;
  }

  if (embedOutcome.brokenEmbed) {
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

export async function extractInstagramMedia(rawUrl: string): Promise<ExtractionResult> {
  const target = await parseUniversalInputUrl(rawUrl);

  const cached = getCachedExtraction(target.cacheKey);
  if (cached) {
    return cached;
  }

  let result: ExtractionResult;

  switch (target.kind) {
    case 'ig_post':
      result = await extractInstagramPostFast(target.shortcode, target.contentType, target.postUrl);
      break;
    case 'ig_story':
      result = await extractInstagramStoryOrHighlight(
        'story',
        target.storyId || target.username,
        target.postUrl,
        target.username,
        target.storyId
      );
      break;
    case 'ig_highlight':
      result = await extractInstagramStoryOrHighlight(
        'highlight',
        target.highlightId,
        target.postUrl,
        undefined,
        target.storyId
      );
      break;
  }

  setCachedExtraction(target.cacheKey, result);
  return result;
}
