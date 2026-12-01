import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { ReelSnapApp } from '@/components/ReelSnapApp';
import {
  LOCALES,
  TRANSLATIONS,
  isSupportedLanguage,
  type LanguageCode,
} from '@/i18n/translations';
import { getBaseUrl } from '@/server/http';

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function resolveLang(raw: string | string[] | undefined): LanguageCode {
  const value = (Array.isArray(raw) ? raw[0] : raw)?.toLowerCase();
  return isSupportedLanguage(value) ? value : 'en';
}

const langUrl = (code: LanguageCode) => (code === 'en' ? '/' : `/?lang=${code}`);

// Server-rendered, per-language SEO metadata (title, description, canonical, hreflang, OG).
export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchParams;
}): Promise<Metadata> {
  const lang = resolveLang((await searchParams).lang);
  const t = TRANSLATIONS[lang];
  const locale = LOCALES.find((item) => item.code === lang) || LOCALES[0];
  const baseUrl = getBaseUrl(await headers());

  return {
    metadataBase: new URL(baseUrl),
    title: t.seo.title,
    description: t.seo.description,
    keywords:
      'instagram video downloader, instagram photo downloader, instagram reels download, ig downloader hd, download instagram carousel, free instagram saver',
    robots: { index: true, follow: true, 'max-image-preview': 'large' },
    alternates: {
      canonical: langUrl(lang),
      languages: {
        ...Object.fromEntries(LOCALES.map((l) => [l.code, langUrl(l.code)])),
        'x-default': '/',
      },
    },
    openGraph: {
      type: 'website',
      siteName: 'ReelSnap',
      title: t.seo.title,
      description: t.seo.description,
      url: langUrl(lang),
      locale: `${locale.code}_${locale.countryCode}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: t.seo.title,
      description: t.seo.description,
    },
  };
}

export default async function HomePage({ searchParams }: { searchParams: SearchParams }) {
  const lang = resolveLang((await searchParams).lang);
  return <ReelSnapApp initialLang={lang} />;
}
