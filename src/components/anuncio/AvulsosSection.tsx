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
  /** Home: tabela recolhida, sem descrição nem botão extra. */
  compact?: boolean;
}

const AvulsosSection: React.FC<AvulsosSectionProps> = ({
  title = avulsosSectionStrings.title,
  description = avulsosSectionStrings.description,
  items = avulsosSectionStrings.items,
  note = avulsosSectionStrings.note,
  ctaText = avulsosSectionStrings.ctaText,
  ctaLink = avulsosSectionStrings.ctaLink,
  ctaMessage = avulsosSectionStrings.ctaMessage,
  compact = false,
}) => {
  return (
    <section className="site-section bg-slate-50">
      <div className="site-shell">
        <div className={compact ? 'mb-3' : 'mb-6'}>
          <h2 className={`font-bold tracking-tight text-secondary ${compact ? 'text-2xl md:text-4xl' : 'text-3xl md:text-4xl'}`}>{title}</h2>
          <p className={`${compact ? 'mt-2' : 'mt-3'} text-slate-600`}>{description}</p>
        </div>

        <details open={!compact} className="rounded-xl border border-slate-200 bg-white">
          <summary className="flex min-h-11 cursor-pointer items-center px-4 py-2 font-semibold text-secondary">Ver preços de recarga e outros serviços</summary>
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
        <p className="mt-3 text-sm text-slate-600">{note}</p>

        {!compact && <div className="mt-6">
          <Link
            href={generateWhatsAppLink(ctaLink, ctaMessage)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('landing_avulsos_cta')}
            className="inline-flex min-h-11 items-center rounded-lg bg-primary px-5 py-3 font-bold text-white hover:bg-red-800"
          >
            {ctaText}
          </Link>
        </div>}
      </div>
    </section>
  );
};

export default AvulsosSection;
