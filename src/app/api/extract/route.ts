import { extractInstagramMedia, ExtractionError } from '@/server/instagramExtractor';
import { checkRateLimit, getClientIp } from '@/server/http';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 30;

const MAX_BODY_CHARS = 32 * 1024;

function errorResponse(status: number, error: string, message: string) {
  return Response.json({ error, message }, { status });
}

// Free Instagram media extraction endpoint
export async function POST(request: Request) {
  const ip = getClientIp(request.headers);
  if (!checkRateLimit(`extract:${ip}`, 25, 60_000)) {
    return errorResponse(429, 'RATE_LIMITED', 'Too many requests. Please wait a moment and try again.');
  }

  let rawUrl = '';
  try {
    const bodyText = await request.text();
    if (bodyText.length > MAX_BODY_CHARS) {
      return errorResponse(413, 'INVALID_URL', 'Request is too large.');
    }
    const body = JSON.parse(bodyText) as { url?: unknown };
    rawUrl = typeof body?.url === 'string' ? body.url : '';
  } catch {
    rawUrl = '';
  }

  if (!rawUrl.trim()) {
    return errorResponse(400, 'INVALID_URL', 'Please paste an Instagram link.');
  }

  try {
    const result = await extractInstagramMedia(rawUrl);
    return Response.json(result);
  } catch (err) {
    if (err instanceof ExtractionError) {
      return errorResponse(err.statusCode, err.code, err.message);
    }
    return errorResponse(
      500,
      'EXTRACTION_FAILED',
      'Unable to fetch this Instagram post right now. Please try again.'
    );
  }
}
