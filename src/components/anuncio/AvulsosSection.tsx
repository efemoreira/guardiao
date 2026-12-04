import React from 'react';
import Link from 'next/link';
import { avulsosSectionStrings, AvulsoServiceItem } from '../../lib/defaultStrings/avulsosSectionStrings';
import { trackWhatsAppClick } from '../../lib/analytics';
import { generateWhatsAppLink } from '../../lib/utils/utils';

interface AvulsosSectionProps {
  title?: string;
  description?: string;
  items?: AvulsoServiceItem[];
  note?: string;
  ctaText?: string;
  ctaLink?: string;
  ctaMessage?: string;
}

const AvulsosSection: React.FC<AvulsosSectionProps> = ({
  title = avulsosSectionStrings.title,
  description = avulsosSectionStrings.description,
  items = avulsosSectionStrings.items,
  note = avulsosSectionStrings.note,
  ctaText = avulsosSectionStrings.ctaText,
  ctaLink = avulsosSectionStrings.ctaLink,
  ctaMessage = avulsosSectionStrings.ctaMessage,
}) => {
  return (
    <section className="py-12 md:py-16 bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6">
          <h2 className="text-3xl font-bold tracking-tight text-secondary md:text-4xl">{title}</h2>
          <p className="mt-3 text-slate-600">{description}</p>
        </div>

        <details className="rounded-xl border border-slate-200 bg-white">
          <summary className="cursor-pointer px-4 py-4 font-semibold text-secondary">Ver preços de recarga e outros serviços</summary>
          <table className="w-full text-left text-sm sm:text-base">
            <thead className="border-y border-slate-200 bg-slate-50 text-secondary">
              <tr>
                <th scope="col" className="px-4 py-3">Serviço</th>
                <th scope="col" className="px-4 py-3 text-right">Preço</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {items.map(item => (
                <tr key={item.id}>
                  <th scope="row" className="px-4 py-3 font-normal text-slate-700">{item.name}</th>
                  <td className="whitespace-nowrap px-4 py-3 text-right font-bold text-secondary">{item.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
        <p className="text-sm text-gray-500 mt-4">{note}</p>

        <div className="mt-6">
          <Link
            href={generateWhatsAppLink(ctaLink, ctaMessage)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('landing_avulsos_cta')}
            className="inline-flex min-h-11 items-center rounded-lg bg-primary px-5 py-3 font-bold text-white hover:bg-red-800"
          >
            {ctaText}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AvulsosSection;
