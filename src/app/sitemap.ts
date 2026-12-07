import type { MetadataRoute } from 'next';
import { pageUrl, sitePages } from '@/lib/siteMetadata';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return Object.keys(sitePages).map(path => ({
    url: pageUrl(path),
    lastModified,
    priority: path === '/' ? 1 : ['/privacidade', '/termos', '/cookies'].includes(path) ? 0.2 : 0.8,
  }));
}
