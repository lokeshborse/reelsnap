export type MediaKind = 'video' | 'image';

export type MediaItem = {
  id: string;
  type: MediaKind;
  url: string;
  thumbnailUrl: string;
  width?: number;
  height?: number;
  durationSec?: number;
  filename: string;
};

export type ExtractionContentKind =
  | 'video'
  | 'reel'
  | 'photo'
  | 'carousel'
  | 'story'
  | 'highlight';

export type ExtractionResult = {
  shortcode: string;
  postUrl: string;
  contentKind?: ExtractionContentKind;
  authorUsername?: string;
  authorName?: string;
  caption?: string;
  media: MediaItem[];
  sourceMethod: 'graphql' | 'embed' | 'page';
  fetchedAt: string;
};

export type ExtractErrorCode =
  | 'INVALID_URL'
  | 'UNSUPPORTED_URL'
  | 'PRIVATE_OR_LOGIN_REQUIRED'
  | 'NOT_FOUND'
  | 'RATE_LIMITED'
  | 'EXTRACTION_FAILED';

export type ExtractErrorResponse = {
  error: ExtractErrorCode;
  message: string;
};
