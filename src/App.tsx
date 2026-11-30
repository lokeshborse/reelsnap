import { useCallback, useEffect, useState } from 'react';
import {
  detectInitialLanguage,
  TRANSLATIONS,
  type LanguageCode,
} from './i18n/translations';
import { useSeo } from './hooks/useSeo';
import { Navbar } from './components/Navbar';
import { DownloaderWorkspace } from './components/DownloaderWorkspace';
import { SeoContentSections } from './components/SeoContentSections';
import { LegalPage } from './components/LegalPage';
import type { LegalPageId } from './i18n/legal';

function readLegalPage(): LegalPageId | null {
  const hash = window.location.hash;
  if (hash === '#/contact') return 'contact';
  if (hash === '#/privacy') return 'privacy';
  if (hash === '#/terms') return 'terms';
  return null;
}

export default function App() {
  const [lang, setLang] = useState<LanguageCode>(() => detectInitialLanguage());
  const [legalPage, setLegalPage] = useState<LegalPageId | null>(() => readLegalPage());
  const t = TRANSLATIONS[lang];

  useSeo(lang, t);

  useEffect(() => {
    const onHashChange = () => {
      const next = readLegalPage();
      setLegalPage(next);
      if (next) {
        window.scrollTo({ top: 0 });
      } else {
        // Home sections are re-mounted after leaving a legal page, so scroll to the target manually.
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
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore history API restrictions
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#111111]">
      <Navbar lang={lang} t={t} onChangeLang={handleChangeLang} />
      <main className="flex-1">
        {legalPage ? (
          <LegalPage page={legalPage} lang={lang} t={t} />
        ) : (
          <>
            <DownloaderWorkspace t={t} />
            <SeoContentSections lang={lang} t={t} onChangeLang={handleChangeLang} />
          </>
        )}
      </main>
    </div>
  );
}
