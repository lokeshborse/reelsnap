type HeaderReader = { get(name: string): string | null };

// Lightweight sliding-window rate limiter per client IP (in-memory, per server instance).
const rateBuckets = new Map<string, number[]>();

export function checkRateLimit(key: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(key) || []).filter((t) => now - t < windowMs);
  if (timestamps.length >= maxRequests) {
    rateBuckets.set(key, timestamps);
    return false;
  }
  timestamps.push(now);
  rateBuckets.set(key, timestamps);
  if (rateBuckets.size > 5000) {
    rateBuckets.clear();
  }
  return true;
}

export function getClientIp(headers: HeaderReader): string {
  const forwarded = headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return headers.get('x-real-ip') || 'unknown';
}

/**
 * Public origin of the site. Uses APP_URL when valid, otherwise a sanitized
 * version of the forwarded / Host headers.
 */
export function getBaseUrl(headers: HeaderReader): string {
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

  const hostHeader = headers.get('x-forwarded-host') || headers.get('host') || 'localhost:3000';
  const rawHost = hostHeader.split(',')[0].trim();
  const safeHost = /^[a-zA-Z0-9.-]+(:\d{1,5})?$/.test(rawHost) ? rawHost : 'localhost:3000';

  const forwardedProto = headers.get('x-forwarded-proto')?.split(',')[0].trim().toLowerCase();
  const isLocal = /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(safeHost);
  const proto = forwardedProto ? (forwardedProto === 'http' ? 'http' : 'https') : isLocal ? 'http' : 'https';

  return `${proto}://${safeHost}`;
}
