'use client';

import { type FormEvent, useRef, useState } from 'react';
import { AlertCircle, ArrowDownToLine, ClipboardPaste, Loader2, X } from 'lucide-react';
import type { ExtractErrorCode, ExtractErrorResponse, ExtractionResult } from '../types/media';
import type { TranslationPack } from '../i18n/translations';
import { MediaResultGrid } from './MediaResultGrid';

type FilterMode = 'all' | 'video' | 'photo' | 'carousel';

type DownloaderWorkspaceProps = {
  t: TranslationPack;
};

export function DownloaderWorkspace({ t }: DownloaderWorkspaceProps) {
  const [url, setUrl] = useState('');
  const [mode, setMode] = useState<FilterMode>('all');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ExtractionResult | null>(null);
  const [errorCode, setErrorCode] = useState<ExtractErrorCode | 'NETWORK_ERROR' | null>(null);
  const [clipboardNotice, setClipboardNotice] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const modes: Array<{ id: FilterMode; label: string }> = [
    { id: 'all', label: t.hero.modeAll },
    { id: 'video', label: t.hero.modeVideo },
    { id: 'photo', label: t.hero.modePhoto },
    { id: 'carousel', label: t.hero.modeCarousel },
  ];

  const handlePaste = async () => {
    setClipboardNotice(null);
    try {
      if (!navigator.clipboard?.readText) {
        setClipboardNotice(t.hero.clipboardError);
        inputRef.current?.focus();
        return;
      }
      const text = await navigator.clipboard.readText();
      if (text.trim()) {
        setUrl(text.trim());
        setErrorCode(null);
      } else {
        inputRef.current?.focus();
      }
    } catch {
      setClipboardNotice(t.hero.clipboardError);
      inputRef.current?.focus();
    }
  };

  const handleClear = () => {
    setUrl('');
    setErrorCode(null);
    setClipboardNotice(null);
    inputRef.current?.focus();
  };

  const handleReset = () => {
    setUrl('');
    setResult(null);
    setErrorCode(null);
    setClipboardNotice(null);
    inputRef.current?.focus();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = url.trim();
    if (!trimmed) {
      setErrorCode('INVALID_URL');
      inputRef.current?.focus();
      return;
    }

    setLoading(true);
    setErrorCode(null);
    setClipboardNotice(null);

    try {
      const response = await fetch('/api/extract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: trimmed }),
      });

      const payload = (await response.json()) as ExtractionResult | ExtractErrorResponse;

      if (!response.ok || 'error' in payload) {
        const code = 'error' in payload ? payload.error : 'EXTRACTION_FAILED';
        setResult(null);
        setErrorCode(code);
      } else {
        setResult(payload);
        setErrorCode(null);
      }
    } catch {
      setResult(null);
      setErrorCode('NETWORK_ERROR');
    } finally {
      setLoading(false);
    }
  };

  const localizedError = errorCode ? t.errors[errorCode] : null;

  return (
    <section id="downloader" className="pt-14 pb-16 sm:pt-20 sm:pb-24 text-center">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <h1
            className="font-bold tracking-tight text-zinc-950 leading-[1.08] text-balance"
            style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.6rem)' }}
          >
            {t.hero.headline}
          </h1>

          <p className="mt-5 mx-auto text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl">
            {t.hero.subheadline}
          </p>

          {/* Format filter segmented control */}
          <div
            role="tablist"
            aria-label="Instagram media type"
            className="mt-8 inline-flex flex-wrap items-center gap-1 p-1 bg-zinc-200/70 rounded-lg"
          >
            {modes.map((tab) => {
              const active = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMode(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-zinc-950 shadow-xs'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Primary URL paste & download bar */}
          <form onSubmit={handleSubmit} noValidate className="mt-4">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-2 bg-white border border-zinc-300 rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.03)] focus-within:border-zinc-900 transition-colors">
              <div className="flex items-center flex-1 min-w-0">
                <label htmlFor="instagram-url-input" className="sr-only">
                  {t.hero.inputPlaceholder}
                </label>
                <input
                  ref={inputRef}
                  id="instagram-url-input"
                  type="url"
                  inputMode="url"
                  autoComplete="off"
                  spellCheck={false}
                  value={url}
                  onChange={(e) => {
                    setUrl(e.target.value);
                    if (errorCode) setErrorCode(null);
                  }}
                  placeholder={t.hero.inputPlaceholder}
                  className="w-full h-12 px-3.5 text-base text-zinc-950 placeholder:text-zinc-400 bg-transparent focus:outline-none min-w-0"
                />

                {url ? (
                  <button
                    type="button"
                    onClick={handleClear}
                    aria-label={t.hero.clearButton}
                    className="inline-flex items-center gap-1.5 h-10 px-3 text-xs font-medium text-zinc-500 hover:text-zinc-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                    <span className="hidden sm:inline">{t.hero.clearButton}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handlePaste}
                    className="inline-flex items-center gap-1.5 h-10 px-3.5 text-xs font-medium text-zinc-700 bg-zinc-100 hover:bg-zinc-200/80 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <ClipboardPaste className="w-4 h-4 text-zinc-500" aria-hidden="true" />
                    <span>{t.hero.pasteButton}</span>
                  </button>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="h-12 px-7 inline-flex items-center justify-center gap-2 text-sm sm:text-base font-semibold text-white bg-[#E11D48] hover:bg-[#BE123C] disabled:opacity-75 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
                ) : (
                  <ArrowDownToLine className="w-4 h-4 shrink-0" aria-hidden="true" />
                )}
                <span>{loading ? t.hero.fetchingButton : t.hero.downloadButton}</span>
              </button>
            </div>
          </form>

          {clipboardNotice && (
            <p className="mt-2.5 text-xs text-zinc-600" role="status">
              {clipboardNotice}
            </p>
          )}

          <p className="mt-3 text-xs sm:text-sm text-zinc-500">{t.hero.supportedNote}</p>

          {/* Accessible error feedback with troubleshooting checklist */}
          {localizedError && (
            <div
              role="alert"
              className="mt-6 p-5 bg-white border border-rose-200 rounded-xl text-start"
            >
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-[#E11D48] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-zinc-950">{localizedError}</p>
                  <p className="mt-3 text-xs font-semibold text-zinc-700">
                    {t.errors.tryChecklistTitle}
                  </p>
                  <ul className="mt-1.5 space-y-1 text-xs text-zinc-600 list-disc ps-4 leading-relaxed">
                    {t.errors.tryChecklistItems.map((tip, idx) => (
                      <li key={idx}>{tip}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Extracted media results */}
        {result && (
          <MediaResultGrid
            result={result}
            filterMode={mode}
            t={t}
            onReset={handleReset}
          />
        )}
      </div>
    </section>
  );
}
