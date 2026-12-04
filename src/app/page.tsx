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
  return buildToolPageMetadata('home', searchParams);
}

export default async function HomePage({ searchParams }: { searchParams: PageSearchParams }) {
  return <ToolPageView toolId="home" searchParams={searchParams} />;
}
