import type { Metadata } from 'next';
import {
  ToolPageView,
  buildToolPageMetadata,
  type PageSearchParams,
} from '@/server/toolPageSeo';

export async function generateMetadata({
  searchParams,
}: {
  searchParams: PageSearchParams;
}): Promise<Metadata> {
  return buildToolPageMetadata('highlights', searchParams);
}

export default async function HighlightsDownloaderPage({
  searchParams,
}: {
  searchParams: PageSearchParams;
}) {
  return <ToolPageView toolId="highlights" searchParams={searchParams} />;
}
