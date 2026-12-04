import { businessGraph, getPlansSchema } from '@/app/seoSchemas';
import { planos } from '@/lib/utils/utils';

export default function SEOSchemas() {
  return (
    <>
      {[businessGraph, getPlansSchema(planos)].map(schema => (
        <script
          key={'@graph' in schema ? 'business' : 'plans'}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
        />
      ))}
    </>
  );
}
