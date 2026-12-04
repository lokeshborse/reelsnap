'use client';

import { type ClipboardEvent, type FormEvent, useCallback, useRef, useState } from 'react';
import Link from 'next/link';
import { AlertCircle, ArrowDownToLine, ClipboardPaste, Loader2, X } from 'lucide-react';
import type { ExtractErrorCode, ExtractErrorResponse, ExtractionResult } from '../types/media';
import type { LanguageCode, TranslationPack } from '../i18n/translations';
import { TOOL_PAGES, TOOL_PAGE_LIST, type ToolPageId } from '../config/toolPages';
import { buildLocalizedHref } from './Navbar';
import { MediaResultGrid } from './MediaResultGrid';

type DownloaderWorkspaceProps = {
  lang: LanguageCode;
  t: TranslationPack;
  activeTool: ToolPageId;
};

function looksLikeSupportedInput(value: string): boolean {
  const s = value.trim().toLowerCase();
  if (!s) return false;
  return s.includes('instagram.com') || s.includes('instagr.am');
}

export function DownloaderWorkspace({ lang, t, activeTool }: DownloaderWorkspaceProps) {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ExtractionResult | null>(null);
  const [errorCode, setErrorCode] = useState<ExtractErrorCode | 'NETWORK_ERROR' | null>(null);
  const [errorDetail, setErrorDetail] = useState<string | null>(null);
  const [clipboardNotice, setClipboardNotice] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const pageConfig = TOOL_PAGES[activeTool];

  // On the homepage in non-English languages, show localized hero text; on dedicated tool pages, show SEO-tailored page copy
  const headline = activeTool === 'home' && lang !== 'en' ? t.hero.headline : pageConfig.hero.headline;
  const subheadline = activeTool === 'home' && lang !== 'en' ? t.hero.subheadline : pageConfig.hero.subheadline;
  const placeholder = activeTool === 'home' && lang !== 'en' ? t.hero.inputPlaceholder : pageConfig.hero.inputPlaceholder;
  const supportedNote = activeTool === 'home' && lang !== 'en' ? t.hero.supportedNote : pageConfig.hero.supportedNote;

  const runExtraction = useCallback(async (rawValue: string) => {
    const trimmed = rawValue.trim();
    if (!trimmed) {
      setErrorCode('INVALID_URL');
      setErrorDetail(null);
      inputRef.current?.focus();
      return;
    }

    setLoading(true);
    setErrorCode(null);
    setErrorDetail(null);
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
        setErrorDetail('message' in payload ? payload.message : null);
      } else {
        setResult(payload);
        setErrorCode(null);
        setErrorDetail(null);
      }
    } catch {
      setResult(null);
      setErrorCode('NETWORK_ERROR');
      setErrorDetail(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const handlePasteButton = async () => {
    setClipboardNotice(null);
    try {
      if (!navigator.clipboard?.readText) {
        setClipboardNotice(t.hero.clipboardError);
        inputRef.current?.focus();
        return;
      }
      const text = (await navigator.clipboard.readText()).trim();
      if (text) {
        setUrl(text);
        setErrorCode(null);
        setErrorDetail(null);
        if (looksLikeSupportedInput(text) && !loading) {
          void runExtraction(text);
        }
      } else {
        inputRef.current?.focus();
      }
    } catch {
      setClipboardNotice(t.hero.clipboardError);
      inputRef.current?.focus();
    }
  };

  const handleInputPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData('text').trim();
    if (pasted && looksLikeSupportedInput(pasted) && !loading) {
      e.preventDefault();
      setUrl(pasted);
      setErrorCode(null);
      setErrorDetail(null);
      void runExtraction(pasted);
    }
  };

  const handleClear = () => {
    setUrl('');
    setErrorCode(null);
    setErrorDetail(null);
    setClipboardNotice(null);
    inputRef.current?.focus();
  };

  const handleReset = () => {
    setUrl('');
    setResult(null);
    setErrorCode(null);
    setErrorDetail(null);
    setClipboardNotice(null);
    inputRef.current?.focus();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;
    await runExtraction(url);
  };

  const localizedError = errorCode ? (lang === 'en' && errorDetail ? errorDetail : t.errors[errorCode]) : null;

  return (
    <section id="downloader" className="pt-12 pb-16 sm:pt-16 sm:pb-24 text-center">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <h1
            className="font-bold tracking-tight text-zinc-950 leading-[1.08] text-balance"
            style={{ fontSize: 'clamp(2.15rem, 4.2vw, 3.45rem)' }}
          >
            {headline}
          </h1>

          <p className="mt-4 mx-auto text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl">
            {subheadline}
          </p>

          {/* Dedicated Multi-Page Tool Switcher (Real SEO routes — universal download works on every page) */}
          <nav
            aria-label="Dedicated downloader tools"
            className="mt-8 inline-flex flex-wrap justify-center items-center gap-1 p-1 bg-zinc-200/70 rounded-xl max-w-full"
          >
            {TOOL_PAGE_LIST.map((tool) => {
              const active = tool.id === activeTool;
              return (
                <Link
                  key={tool.id}
                  href={buildLocalizedHref(tool.slug, lang)}
                  aria-current={active ? 'page' : undefined}
                  className={`px-3 sm:px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48] ${
                    active
                      ? 'bg-white text-zinc-950 shadow-xs font-semibold'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  {tool.shortLabel}
                </Link>
              );
            })}
          </nav>

          {/* Universal URL paste & instant download bar */}
          <form onSubmit={handleSubmit} noValidate className="mt-4">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-2 bg-white border border-zinc-300 rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.03)] focus-within:border-zinc-900 transition-colors">
              <div className="flex items-center flex-1 min-w-0">
                <label htmlFor="universal-media-url-input" className="sr-only">
                  {placeholder}
                </label>
                <input
                  ref={inputRef}
                  id="universal-media-url-input"
                  type="text"
                  inputMode="url"
                  autoComplete="off"
                  spellCheck={false}
                  value={url}
                  onPaste={handleInputPaste}
                  onChange={(e) => {
                    setUrl(e.target.value);
                    if (errorCode) {
                      setErrorCode(null);
                      setErrorDetail(null);
                    }
                  }}
                  placeholder={placeholder}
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
                    onClick={handlePasteButton}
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

          <p className="mt-3 text-xs sm:text-sm text-zinc-500">{supportedNote}</p>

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

        {/* Universal extracted media results (displays EVERY extracted photo/video on every page) */}
        {result && (
          <MediaResultGrid
            result={result}
            t={t}
            onReset={handleReset}
          />
        )}
      </div>
    </section>
  );
}
