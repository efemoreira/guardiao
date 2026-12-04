import { pageMetadata } from '@/lib/siteMetadata';
import AnuncioContent from '@/components/anuncio/AnuncioContent';

export const metadata = pageMetadata('/anuncio');

export default function Anuncio() {
  return <AnuncioContent />;
}
