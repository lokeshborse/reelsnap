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
  return buildToolPageMetadata('photos', searchParams);
}

export default async function PhotoDownloaderPage({
  searchParams,
}: {
  searchParams: PageSearchParams;
}) {
  return <ToolPageView toolId="photos" searchParams={searchParams} />;
}
