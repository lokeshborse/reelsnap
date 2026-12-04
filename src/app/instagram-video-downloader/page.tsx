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
  return buildToolPageMetadata('video', searchParams);
}

export default async function VideoDownloaderPage({
  searchParams,
}: {
  searchParams: PageSearchParams;
}) {
  return <ToolPageView toolId="video" searchParams={searchParams} />;
}
