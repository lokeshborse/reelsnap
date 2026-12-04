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
  return buildToolPageMetadata('story', searchParams);
}

export default async function StoryDownloaderPage({
  searchParams,
}: {
  searchParams: PageSearchParams;
}) {
  return <ToolPageView toolId="story" searchParams={searchParams} />;
}
