import fs from 'fs';
import path from 'path';
import type { ToolPageId } from '@/config/toolPages';

const ALLOWED_FOLDERS: Record<ToolPageId, ToolPageId> = {
  home: 'home',
  video: 'video',
  reels: 'reels',
  story: 'story',
  photos: 'photos',
  highlights: 'highlights',
};

const EXTENSIONS = ['.png', '.webp', '.jpg', '.jpeg'] as const;
const STEP_KEYS = ['step-1', 'step-2', 'step-3'] as const;
const ALT_KEYS: Record<(typeof STEP_KEYS)[number], string[]> = {
  'step-1': ['step-1', 'step1', '1'],
  'step-2': ['step-2', 'step2', '2'],
  'step-3': ['step-3', 'step3', '3'],
};

export type ResolvedStepImages = {
  'step-1': string | null;
  'step-2': string | null;
  'step-3': string | null;
};

/**
 * Checks `/public/img/<folder>/` on the server for user-provided step guide images
 * (e.g. step-1.png, step-2.jpg, step-3.webp, or 1.png, 2.png, 3.png).
 * Returns public URL paths when present or null when not added yet so the browser
 * never triggers 404 requests and gracefully displays the editorial diagram instead.
 */
export function resolveStepImages(toolId: ToolPageId): ResolvedStepImages {
  const safeFolder = ALLOWED_FOLDERS[toolId];
  const basePublicImg = path.resolve(process.cwd(), 'public', 'img');
  const folderPath = path.resolve(basePublicImg, safeFolder);

  if (!folderPath.startsWith(basePublicImg + path.sep)) {
    return { 'step-1': null, 'step-2': null, 'step-3': null };
  }

  const resolved: ResolvedStepImages = {
    'step-1': null,
    'step-2': null,
    'step-3': null,
  };

  if (!fs.existsSync(folderPath)) {
    return resolved;
  }

  for (const stepKey of STEP_KEYS) {
    outer: for (const candidate of ALT_KEYS[stepKey]) {
      for (const ext of EXTENSIONS) {
        const filename = `${candidate}${ext}`;
        const fullPath = path.resolve(folderPath, filename);
        if (fullPath.startsWith(folderPath + path.sep) && fs.existsSync(fullPath)) {
          resolved[stepKey] = `/img/${safeFolder}/${filename}`;
          break outer;
        }
      }
    }
  }

  return resolved;
}
