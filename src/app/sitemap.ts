import type { MetadataRoute } from 'next';
import { isIndexable, type PageInfo, pageUrl, sitePages } from '@/lib/siteMetadata';

export const dynamic = 'force-static';

type PagePath = keyof typeof sitePages;

const legal: string[] = ['/privacidade', '/termos', '/cookies'];
const defaultUpdated = '2026-10-23';

export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(sitePages) as PagePath[])
    .filter(isIndexable)
    .map(path => {
      const page: PageInfo = sitePages[path];
      return {
        url: pageUrl(path),
        // Data real da última mudança de conteúdo (atualizar em siteMetadata.ts), não a hora do build.
        lastModified: new Date(`${page.updated ?? defaultUpdated}T12:00:00-03:00`),
        changeFrequency: path === '/' ? 'weekly' as const : legal.includes(path) ? 'yearly' as const : 'monthly' as const,
        priority: path === '/' ? 1 : legal.includes(path) ? 0.2 : 0.8,
      };
    });
}
