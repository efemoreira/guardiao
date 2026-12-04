import type { MetadataRoute } from 'next';
import { pageUrl, sitePages } from '@/lib/siteMetadata';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.keys(sitePages).map(path => ({ url: pageUrl(path) }));
}
