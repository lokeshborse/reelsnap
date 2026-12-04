import { useEffect } from 'react';
import { LOCALES, type LanguageCode, type TranslationPack } from '../i18n/translations';
import { TOOL_PAGES, type ToolPageId } from '../config/toolPages';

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

export function useSeo(lang: LanguageCode, t: TranslationPack, toolId: ToolPageId) {
  useEffect(() => {
    const localeMeta = LOCALES.find((item) => item.code === lang) || LOCALES[0];
    const pageConfig = TOOL_PAGES[toolId];

    const title = toolId === 'home' && lang !== 'en' ? t.seo.title : pageConfig.seo.title;
    const description =
      toolId === 'home' && lang !== 'en' ? t.seo.description : pageConfig.seo.description;

    document.documentElement.lang = localeMeta.code;
    document.documentElement.dir = localeMeta.dir;
    document.title = title;

    setMeta('name', 'description', description);
    setMeta('name', 'keywords', pageConfig.seo.keywords);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:locale', `${localeMeta.code}_${localeMeta.countryCode}`);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);

    const originPath = `${window.location.origin}${window.location.pathname}`;
    const canonicalUrl = lang === 'en' ? originPath : `${originPath}?lang=${lang}`;
    setCanonical(canonicalUrl);
    setMeta('property', 'og:url', canonicalUrl);
  }, [lang, t, toolId]);
}
