import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { ReelSnapApp } from '@/components/ReelSnapApp';
import { TOOL_PAGES, type ToolPageId } from '@/config/toolPages';
import {
  LOCALES,
  TRANSLATIONS,
  isSupportedLanguage,
  type LanguageCode,
} from '@/i18n/translations';
import { getBaseUrl } from '@/server/http';
import { resolveStepImages } from '@/server/stepImages';

export type PageSearchParams = Promise<Record<string, string | string[] | undefined>>;

export function resolveLang(raw: string | string[] | undefined): LanguageCode {
  const value = (Array.isArray(raw) ? raw[0] : raw)?.toLowerCase();
  return isSupportedLanguage(value) ? value : 'en';
}

function buildLangPath(slug: string, code: LanguageCode): string {
  if (code === 'en') return slug;
  return `${slug}?lang=${code}`;
}

export async function buildToolPageMetadata(
  toolId: ToolPageId,
  searchParams: PageSearchParams
): Promise<Metadata> {
  const lang = resolveLang((await searchParams).lang);
  const t = TRANSLATIONS[lang];
  const locale = LOCALES.find((item) => item.code === lang) || LOCALES[0];
  const pageConfig = TOOL_PAGES[toolId];
  const baseUrl = getBaseUrl(await headers());

  const title = toolId === 'home' && lang !== 'en' ? t.seo.title : pageConfig.seo.title;
  const description =
    toolId === 'home' && lang !== 'en' ? t.seo.description : pageConfig.seo.description;

  return {
    metadataBase: new URL(baseUrl),
    title,
    description,
    keywords: pageConfig.seo.keywords,
    robots: { index: true, follow: true, 'max-image-preview': 'large' },
    alternates: {
      canonical: buildLangPath(pageConfig.slug, lang),
      languages: {
        ...Object.fromEntries(LOCALES.map((l) => [l.code, buildLangPath(pageConfig.slug, l.code)])),
        'x-default': pageConfig.slug,
      },
    },
    openGraph: {
      type: 'website',
      siteName: 'ReelSnap',
      title,
      description,
      url: buildLangPath(pageConfig.slug, lang),
      locale: `${locale.code}_${locale.countryCode}`,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export async function ToolPageView({
  toolId,
  searchParams,
}: {
  toolId: ToolPageId;
  searchParams: PageSearchParams;
}) {
  const lang = resolveLang((await searchParams).lang);
  const pageConfig = TOOL_PAGES[toolId];
  const stepImages = resolveStepImages(toolId);
  const baseUrl = getBaseUrl(await headers());

  const pageUrl = `${baseUrl}${pageConfig.slug === '/' ? '' : pageConfig.slug}`;

  const breadcrumbItems =
    toolId === 'home'
      ? [{ '@type': 'ListItem', position: 1, name: 'ReelSnap', item: `${baseUrl}/` }]
      : [
          { '@type': 'ListItem', position: 1, name: 'ReelSnap', item: `${baseUrl}/` },
          { '@type': 'ListItem', position: 2, name: pageConfig.toolTitle, item: pageUrl },
        ];

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: `ReelSnap – ${pageConfig.toolTitle}`,
        url: pageUrl,
        applicationCategory: 'MultimediaApplication',
        operatingSystem: 'All',
        browserRequirements: 'Requires JavaScript',
        inLanguage: LOCALES.map((l) => l.code),
        description: pageConfig.seo.description,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbItems,
      },
      {
        '@type': 'HowTo',
        name: pageConfig.guide.sectionTitle,
        description: pageConfig.guide.sectionSubtitle,
        step: pageConfig.guide.steps.map((step, index) => ({
          '@type': 'HowToStep',
          position: index + 1,
          name: step.title,
          text: step.description,
          ...(stepImages[step.imageBaseName]
            ? { image: `${baseUrl}${stepImages[step.imageBaseName]}` }
            : {}),
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: pageConfig.faq.items.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      <ReelSnapApp initialLang={lang} toolId={toolId} stepImages={stepImages} />
    </>
  );
}
