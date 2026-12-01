import { useEffect } from 'react';
import { LOCALES, type LanguageCode, type TranslationPack } from '../i18n/translations';

// The initial <head> (title, description, canonical, hreflang, Open Graph) is rendered on the
// server by `generateMetadata` in app/page.tsx. This hook only keeps it in sync when the visitor
// switches language on the client (the URL changes via history.replaceState, not navigation).

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(href: string) {
  let el = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function useSeo(lang: LanguageCode, t: TranslationPack) {
  useEffect(() => {
    const localeMeta = LOCALES.find((item) => item.code === lang) || LOCALES[0];

    document.documentElement.lang = localeMeta.code;
    document.documentElement.dir = localeMeta.dir;
    document.title = t.seo.title;

    setMeta('name', 'description', t.seo.description);
    setMeta('property', 'og:title', t.seo.title);
    setMeta('property', 'og:description', t.seo.description);
    setMeta('property', 'og:locale', `${localeMeta.code}_${localeMeta.countryCode}`);
    setMeta('name', 'twitter:title', t.seo.title);
    setMeta('name', 'twitter:description', t.seo.description);

    const originPath = `${window.location.origin}${window.location.pathname}`;
    const canonicalUrl = lang === 'en' ? originPath : `${originPath}?lang=${lang}`;
    setCanonical(canonicalUrl);
    setMeta('property', 'og:url', canonicalUrl);
  }, [lang, t]);
}
