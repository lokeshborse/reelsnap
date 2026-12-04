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
  return buildToolPageMetadata('reels', searchParams);
}

export default async function ReelsDownloaderPage({
  searchParams,
}: {
  searchParams: PageSearchParams;
}) {
  return <ToolPageView toolId="reels" searchParams={searchParams} />;
}
