import { pageMetadata } from '@/lib/siteMetadata';
import AnuncioLayout from '@/components/anuncio/AnuncioLayout';
import QuoteForm from '@/components/commercial/QuoteForm';
export const metadata = pageMetadata('/orcamento');
export default function QuotePage() {
  return <AnuncioLayout><QuoteForm /></AnuncioLayout>;
}
