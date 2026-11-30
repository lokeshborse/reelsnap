import { useEffect } from 'react';
import { LOCALES, type LanguageCode, type TranslationPack } from '../i18n/translations';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function syncHreflangLinks(originPath: string) {
  const existing = document.head.querySelectorAll('link[rel="alternate"][data-reelsnap-hreflang]');
  existing.forEach((node) => node.remove());

  LOCALES.forEach((locale) => {
    const link = document.createElement('link');
    link.rel = 'alternate';
    link.hreflang = locale.code;
    link.href = locale.code === 'en' ? originPath : `${originPath}?lang=${locale.code}`;
    link.setAttribute('data-reelsnap-hreflang', 'true');
    document.head.appendChild(link);
  });

  const xDefault = document.createElement('link');
  xDefault.rel = 'alternate';
  xDefault.hreflang = 'x-default';
  xDefault.href = originPath;
  xDefault.setAttribute('data-reelsnap-hreflang', 'true');
  document.head.appendChild(xDefault);
}

export function useSeo(lang: LanguageCode, t: TranslationPack) {
  useEffect(() => {
    const localeMeta = LOCALES.find((item) => item.code === lang) || LOCALES[0];

    document.documentElement.lang = localeMeta.code;
    document.documentElement.dir = localeMeta.dir;
    document.title = t.seo.title;

    upsertMeta('name', 'description', t.seo.description);
    upsertMeta('property', 'og:title', t.seo.title);
    upsertMeta('property', 'og:description', t.seo.description);
    upsertMeta('property', 'og:locale', `${localeMeta.code}_${localeMeta.countryCode}`);
    upsertMeta('name', 'twitter:title', t.seo.title);
    upsertMeta('name', 'twitter:description', t.seo.description);

    const originPath = `${window.location.origin}${window.location.pathname}`;
    const canonicalUrl = lang === 'en' ? originPath : `${originPath}?lang=${lang}`;
    upsertCanonical(canonicalUrl);
    upsertMeta('property', 'og:url', canonicalUrl);
    syncHreflangLinks(originPath);
  }, [lang, t]);
}
