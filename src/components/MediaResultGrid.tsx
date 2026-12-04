'use client';

import { useState } from 'react';
import { Download, ExternalLink, Film, Image as ImageIcon, Loader2, RotateCcw } from 'lucide-react';
import type { ExtractionResult, MediaItem } from '../types/media';
import type { TranslationPack } from '../i18n/translations';

type MediaResultGridProps = {
  result: ExtractionResult;
  t: TranslationPack;
  onReset: () => void;
};

function buildProxyUrl(mediaUrl: string, download: boolean, filename?: string): string {
  const params = new URLSearchParams({
    url: mediaUrl,
    download: download ? '1' : '0',
  });
  if (filename) {
    params.set('filename', filename);
  }
  return `/api/media/proxy?${params.toString()}`;
}

function formatDuration(sec?: number): string | null {
  if (!sec || sec <= 0) return null;
  const mins = Math.floor(sec / 60);
  const rem = sec % 60;
  return `${mins}:${rem.toString().padStart(2, '0')}`;
}

function isSafeHttpsUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function MediaItemCard({
  item,
  index,
  t,
}: {
  item: MediaItem;
  index: number;
  t: TranslationPack;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const [saving, setSaving] = useState(false);

  const previewUrl = buildProxyUrl(item.thumbnailUrl, false);
  const videoStreamUrl = buildProxyUrl(item.url, false);
  const downloadUrl = buildProxyUrl(item.url, true, item.filename);
  const durationLabel = formatDuration(item.durationSec);

  const handleDownload = () => {
    setSaving(true);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = item.filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => setSaving(false), 1400);
  };

  return (
    <article className="bg-white border border-zinc-200 rounded-xl overflow-hidden flex flex-col">
      <div className="relative aspect-[4/5] bg-zinc-100 flex items-center justify-center overflow-hidden">
        {item.type === 'video' ? (
          <video
            src={videoStreamUrl}
            poster={imgFailed ? undefined : previewUrl}
            controls
            playsInline
            preload="metadata"
            className="w-full h-full object-cover bg-zinc-950"
          />
        ) : !imgFailed ? (
          <img
            src={previewUrl}
            alt={`Extracted photo ${index + 1}`}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full p-6 flex flex-col items-center justify-center text-center bg-gradient-to-br from-zinc-100 to-zinc-200/70 text-zinc-600">
            <ImageIcon className="w-8 h-8 mb-3 text-zinc-400" aria-hidden="true" />
            <p className="text-xs leading-relaxed max-w-[200px]">{t.result.previewUnavailable}</p>
          </div>
        )}
      </div>

      <div className="p-4 flex flex-col gap-3 flex-1 justify-between">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-500 tabular-nums">
          <span className="font-medium text-zinc-800 inline-flex items-center gap-1.5">
            {item.type === 'video' ? (
              <Film className="w-3.5 h-3.5 text-zinc-500" aria-hidden="true" />
            ) : (
              <ImageIcon className="w-3.5 h-3.5 text-zinc-500" aria-hidden="true" />
            )}
            {item.type === 'video' ? t.result.videoLabel : t.result.photoLabel}
          </span>
          {item.width && item.height && (
            <>
              <span aria-hidden="true">·</span>
              <span>
                {item.width}×{item.height}
              </span>
            </>
          )}
          {durationLabel && (
            <>
              <span aria-hidden="true">·</span>
              <span>{durationLabel}</span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={handleDownload}
          disabled={saving}
          className="w-full h-11 px-4 inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-zinc-950 hover:bg-[#E11D48] disabled:opacity-70 rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
        >
          {saving ? (
            <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
          ) : (
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
          )}
          <span>
            {saving
              ? t.result.downloading
              : item.type === 'video'
                ? t.result.downloadVideo
                : t.result.downloadPhoto}
          </span>
        </button>
      </div>
    </article>
  );
}

export function MediaResultGrid({ result, t, onReset }: MediaResultGridProps) {
  const [downloadingAll, setDownloadingAll] = useState(false);

  // Always show ALL extracted media items regardless of which tool page the user is on
  const displayItems = result.media;
  const safeOriginalUrl = isSafeHttpsUrl(result.postUrl) ? result.postUrl : null;

  const handleDownloadAll = () => {
    setDownloadingAll(true);
    displayItems.forEach((item, idx) => {
      window.setTimeout(() => {
        const link = document.createElement('a');
        link.href = buildProxyUrl(item.url, true, item.filename);
        link.download = item.filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }, idx * 450);
    });
    window.setTimeout(() => setDownloadingAll(false), displayItems.length * 450 + 700);
  };

  return (
    <section
      aria-live="polite"
      className="mt-10 pt-8 border-t border-zinc-200 text-start"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-zinc-500 mb-1.5 tabular-nums">
            <span className="font-semibold text-zinc-900">{t.result.readyTitle}</span>
            <span aria-hidden="true">·</span>
            <span>
              {displayItems.length} {t.result.itemsFound}
            </span>
            {result.authorUsername && (
              <>
                <span aria-hidden="true">·</span>
                <span>@{result.authorUsername}</span>
              </>
            )}
          </div>
          {result.caption && (
            <p className="text-sm text-zinc-600 line-clamp-2 max-w-2xl leading-relaxed">
              {result.caption}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {displayItems.length > 1 && (
            <button
              type="button"
              onClick={handleDownloadAll}
              disabled={downloadingAll}
              className="inline-flex items-center gap-2 h-10 px-4 text-sm font-semibold text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {downloadingAll ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              ) : (
                <Download className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{t.result.downloadAll}</span>
            </button>
          )}

          {safeOriginalUrl && (
            <a
              href={safeOriginalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 h-10 px-3.5 text-sm font-medium text-zinc-700 bg-white border border-zinc-200 hover:border-zinc-400 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.result.openOriginal}</span>
              <ExternalLink className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
            </a>
          )}

          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 h-10 px-3.5 text-sm font-medium text-zinc-600 hover:text-zinc-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.result.newSearch}</span>
          </button>
        </div>
      </div>

      <div
        className={`grid gap-6 ${
          displayItems.length === 1
            ? 'grid-cols-1 max-w-sm'
            : displayItems.length === 2
              ? 'grid-cols-1 sm:grid-cols-2 max-w-3xl'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
        }`}
      >
        {displayItems.map((item, idx) => (
          <MediaItemCard key={item.id} item={item} index={idx} t={t} />
        ))}
      </div>
    </section>
  );
}
