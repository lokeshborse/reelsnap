'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Check, ChevronDown, Globe, Search } from 'lucide-react';
import Image from 'next/image';
import logo from '../img/logo.png';
import { LOCALES, type LanguageCode, type TranslationPack } from '../i18n/translations';
import { TOOL_PAGES, type ToolPageId } from '../config/toolPages';

type NavbarProps = {
  lang: LanguageCode;
  t: TranslationPack;
  activeTool: ToolPageId;
  onChangeLang: (next: LanguageCode) => void;
};

const TOP_NAV_TOOLS: ToolPageId[] = ['video', 'reels', 'story', 'photos'];

export function buildLocalizedHref(slug: string, lang: LanguageCode): string {
  if (lang === 'en') return slug;
  return `${slug}?lang=${lang}`;
}

export function Navbar({ lang, t, activeTool, onChangeLang }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const menuRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const activeLocale = useMemo(
    () => LOCALES.find((item) => item.code === lang) || LOCALES[0],
    [lang]
  );

  const filteredLocales = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return LOCALES;
    return LOCALES.filter(
      (item) =>
        item.nativeName.toLowerCase().includes(q) ||
        item.countryName.toLowerCase().includes(q) ||
        item.countryCode.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);

    const handlePointerDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 bg-[#FAFAFA]/95 backdrop-blur-sm border-b border-zinc-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <Link
          href={buildLocalizedHref('/', lang)}
          className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E11D48] rounded"
        >
          <Image src={logo} alt="ReelSnap" className="h-9 w-auto" priority />
        </Link>

        {/* Zone 2: 5 concise single-line tool navigation links */}
        <nav
          aria-label="Primary tool navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
        >
          {TOP_NAV_TOOLS.map((toolId) => {
            const page = TOOL_PAGES[toolId];
            const isActive = activeTool === toolId;
            return (
              <Link
                key={toolId}
                href={buildLocalizedHref(page.slug, lang)}
                aria-current={isActive ? 'page' : undefined}
                className={`hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-zinc-950 font-semibold underline decoration-[#E11D48] decoration-2' : ''
                }`}
              >
                {page.shortLabel}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single primary control — Country & Language Selector (Country-wise only) */}
        <div className="relative shrink-0" ref={menuRef}>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-haspopup="listbox"
            aria-label={t.nav.selectLanguage}
            className="inline-flex items-center gap-2 h-10 px-3.5 text-sm font-medium text-zinc-800 bg-white border border-zinc-200 rounded-lg hover:border-zinc-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48] cursor-pointer"
          >
            <Globe className="w-4 h-4 text-zinc-500 shrink-0" aria-hidden="true" />
            <span className="text-xs font-semibold text-zinc-500 tabular-nums">
              {activeLocale.countryCode}
            </span>
            <span className="max-w-[110px] truncate">{activeLocale.nativeName}</span>
            <ChevronDown
              className={`w-4 h-4 text-zinc-400 transition-transform duration-150 ${
                open ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {open && (
            <div
              role="listbox"
              aria-label={t.nav.selectLanguage}
              className="absolute end-0 mt-2 w-72 bg-white border border-zinc-200 rounded-xl shadow-lg overflow-hidden z-50"
            >
              <div className="p-2.5 border-b border-zinc-100">
                <div className="relative flex items-center">
                  <Search
                    className="w-4 h-4 text-zinc-400 absolute start-3 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t.nav.searchCountry}
                    className="w-full ps-9 pe-3 py-2 text-sm bg-zinc-50 border border-zinc-200 rounded-lg text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-900"
                  />
                </div>
              </div>

              <div className="max-h-72 overflow-y-auto py-1">
                {filteredLocales.map((locale) => {
                  const selected = locale.code === lang;
                  return (
                    <button
                      key={locale.code}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => {
                        onChangeLang(locale.code);
                        setOpen(false);
                      }}
                      className={`w-full px-3.5 py-2.5 flex items-center justify-between gap-3 text-start text-sm transition-colors cursor-pointer ${
                        selected
                          ? 'bg-zinc-100 text-zinc-950 font-semibold'
                          : 'text-zinc-700 hover:bg-zinc-50'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span className="text-xs font-mono text-zinc-400 w-6 shrink-0 tabular-nums">
                          {locale.countryCode}
                        </span>
                        <span className="truncate">{locale.nativeName}</span>
                        <span className="text-xs text-zinc-400 truncate">
                          {locale.countryName}
                        </span>
                      </span>
                      {selected && (
                        <Check className="w-4 h-4 text-[#E11D48] shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
                {filteredLocales.length === 0 && (
                  <p className="px-4 py-4 text-xs text-zinc-500 text-center">
                    No matching country or language
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
