'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  detectInitialLanguage,
  TRANSLATIONS,
  type LanguageCode,
} from '@/i18n/translations';
import { useSeo } from '@/hooks/useSeo';
import type { ToolPageId } from '@/config/toolPages';
import type { ResolvedStepImages } from '@/server/stepImages';
import { Navbar } from './Navbar';
import { DownloaderWorkspace } from './DownloaderWorkspace';
import { SeoContentSections } from './SeoContentSections';
import { LegalPage } from './LegalPage';
import type { LegalPageId } from '@/i18n/legal';

function readLegalPage(): LegalPageId | null {
  const hash = window.location.hash;
  if (hash === '#/contact') return 'contact';
  if (hash === '#/privacy') return 'privacy';
  if (hash === '#/terms') return 'terms';
  return null;
}

type ReelSnapAppProps = {
  /** Language resolved on the server from ?lang=, so the first HTML is already localized. */
  initialLang: LanguageCode;
  /** Active dedicated SEO page (home, video, reels, story, photos, highlights). */
  toolId: ToolPageId;
  /** Auto-detected step guide images from /public/img/<tool>/. */
  stepImages: ResolvedStepImages;
};

export function ReelSnapApp({ initialLang, toolId, stepImages }: ReelSnapAppProps) {
  const [lang, setLang] = useState<LanguageCode>(initialLang);
  const [legalPage, setLegalPage] = useState<LegalPageId | null>(null);
  const t = TRANSLATIONS[lang];

  useSeo(lang, t, toolId);

  // Sync when navigating between pages with a ?lang= query param
  useEffect(() => {
    setLang(initialLang);
  }, [initialLang]);

  // After hydration: pick up saved / browser language when the URL has no ?lang=.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (!params.get('lang')) {
      const detected = detectInitialLanguage();
      setLang((current) => (detected !== current ? detected : current));
    }
  }, []);

  useEffect(() => {
    setLegalPage(readLegalPage());

    const onHashChange = () => {
      const next = readLegalPage();
      setLegalPage(next);
      if (next) {
        window.scrollTo({ top: 0 });
      } else {
        const id = window.location.hash.slice(1);
        window.requestAnimationFrame(() => {
          if (id) document.getElementById(id)?.scrollIntoView();
          else window.scrollTo({ top: 0 });
        });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleChangeLang = useCallback((nextLang: LanguageCode) => {
    setLang(nextLang);
    try {
      window.localStorage.setItem('reelsnap_lang', nextLang);
    } catch {
      // Ignore storage failures in sandboxed iframes
    }
    try {
      const url = new URL(window.location.href);
      if (nextLang === 'en') {
        url.searchParams.delete('lang');
      } else {
        url.searchParams.set('lang', nextLang);
      }
      window.history.replaceState(window.history.state, '', url.toString());
    } catch {
      // Ignore history API restrictions
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#111111]">
      <Navbar lang={lang} t={t} activeTool={toolId} onChangeLang={handleChangeLang} />
      <main className="flex-1">
        {legalPage ? (
          <LegalPage page={legalPage} lang={lang} t={t} />
        ) : (
          <>
            <DownloaderWorkspace lang={lang} t={t} activeTool={toolId} />
            <SeoContentSections
              lang={lang}
              t={t}
              activeTool={toolId}
              stepImages={stepImages}
            />
          </>
        )}
      </main>
    </div>
  );
}
