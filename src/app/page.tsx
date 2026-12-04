import SEOSchemas from '@/components/common/SEOSchemas';
import MainLayout from '@/components/layout/MainLayout';
import HomePage from '@/components/home/HomePage';
import { pageMetadata } from '@/lib/siteMetadata';

export const metadata = pageMetadata('/');

export default function Page() {
  return (
    <MainLayout>
      <SEOSchemas />
      <HomePage />
    </MainLayout>
  );
}
