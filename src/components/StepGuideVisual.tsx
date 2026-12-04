'use client';

import { useState } from 'react';
import { ArrowDownToLine, Check, ClipboardPaste, Copy, Link2, Play, Image as ImageIcon } from 'lucide-react';
import type { ToolPageId } from '@/config/toolPages';

type StepGuideVisualProps = {
  toolId: ToolPageId;
  stepNumber: '01' | '02' | '03';
  caption: string;
  imageSrc: string | null;
  alt: string;
};

const SAMPLE_URLS: Record<ToolPageId, string> = {
  home: 'instagram.com/reel/C8xK2p... ',
  video: 'instagram.com/p/C9mV4q...',
  reels: 'instagram.com/reel/C8xK2p...',
  story: 'instagram.com/stories/user/34...',
  photos: 'instagram.com/p/C7rP9w...',
  highlights: 'instagram.com/stories/highlights/18...',
};

export function StepGuideVisual({
  toolId,
  stepNumber,
  caption,
  imageSrc,
  alt,
}: StepGuideVisualProps) {
  const [failed, setFailed] = useState(false);

  if (imageSrc && !failed) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100">
        <img
          src={imageSrc}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  const sampleUrl = SAMPLE_URLS[toolId];

  // Clean editorial vector/UI illustration rendered until user drops custom images into public/img/<tool>/
  return (
    <div
      aria-label={alt}
      className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-zinc-200 bg-[#FAFAFA] p-4 flex flex-col justify-between select-none"
    >
      <div className="flex items-center justify-between text-[11px] text-zinc-400 tabular-nums">
        <span className="font-medium text-zinc-500">{caption}</span>
        <span>{stepNumber} / 03</span>
      </div>

      {stepNumber === '01' && (
        <div className="my-auto mx-auto w-full max-w-[230px] rounded-lg border border-zinc-200 bg-white p-3 space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center">
                {toolId === 'photos' ? (
                  <ImageIcon className="w-3 h-3 text-zinc-600" aria-hidden="true" />
                ) : (
                  <Play className="w-3 h-3 text-zinc-600" aria-hidden="true" />
                )}
              </span>
              <span className="h-2 w-16 rounded bg-zinc-200" />
            </div>
            <span className="text-xs font-bold tracking-widest text-zinc-400">···</span>
          </div>
          <div className="rounded-md bg-zinc-950 text-white px-3 py-2 flex items-center justify-between text-xs font-medium">
            <span className="inline-flex items-center gap-1.5">
              <Link2 className="w-3.5 h-3.5 text-[#FB7185]" aria-hidden="true" />
              Copy Link
            </span>
            <Copy className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
          </div>
        </div>
      )}

      {stepNumber === '02' && (
        <div className="my-auto mx-auto w-full max-w-[245px] rounded-lg border border-zinc-200 bg-white p-2.5 space-y-2">
          <div className="flex items-center gap-1.5 rounded-md border border-zinc-300 bg-zinc-50 px-2.5 py-2 text-[11px] text-zinc-600">
            <span className="truncate flex-1 font-mono text-[10px]">{sampleUrl}</span>
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-zinc-200/80 text-zinc-700 font-sans font-medium shrink-0">
              <ClipboardPaste className="w-2.5 h-2.5" aria-hidden="true" />
              Paste
            </span>
          </div>
          <div className="w-full rounded-md bg-[#E11D48] text-white py-1.5 text-center text-xs font-semibold">
            Download
          </div>
        </div>
      )}

      {stepNumber === '03' && (
        <div className="my-auto mx-auto w-full max-w-[235px] rounded-lg border border-zinc-200 bg-white p-3 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-zinc-900">
              {toolId === 'photos' ? 'Original HD · JPG' : 'Full HD · MP4'}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700">
              <Check className="w-3 h-3" aria-hidden="true" />
              Ready
            </span>
          </div>
          <div className="w-full rounded-md bg-zinc-950 text-white py-2 px-3 flex items-center justify-center gap-1.5 text-xs font-semibold">
            <ArrowDownToLine className="w-3.5 h-3.5 text-[#FB7185]" aria-hidden="true" />
            <span>Save to Device</span>
          </div>
        </div>
      )}

      <div className="text-[11px] text-zinc-400">
        ReelSnap · Instagram
      </div>
    </div>
  );
}
