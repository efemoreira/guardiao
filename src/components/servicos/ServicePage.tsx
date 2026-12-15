import Link from 'next/link';
import { businessGraph } from '@/app/seoSchemas';
import Reveal from '../shared/Reveal';
import MainLayout from '@/components/layout/MainLayout';
import ServiceWhatsAppCta from './ServiceWhatsAppCta';
import { servicePages, ServicePageKey } from '@/lib/servicePages';
import { pageUrl, sitePages, SITE_NAME, SITE_URL } from '@/lib/siteMetadata';

const serviceArea = [
  { '@type': 'City', name: 'Fortaleza' },
  { '@type': 'Place', name: 'Região Metropolitana de Fortaleza' },
];

function serviceSchema(path: ServicePageKey) {
  const page = servicePages[path];
  const url = pageUrl(path);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      businessGraph['@graph'][0],
      {
        '@type': 'Service',
        '@id': `${url}#servico`,
        name: page.serviceName,
        description: page.serviceDescription,
        url,
        provider: { '@id': `${SITE_URL}/#organizacao` },
        areaServed: serviceArea,
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: page.faq.map(item => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: SITE_NAME, item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: sitePages[path].title, item: url },
        ],
      },
    ],
  };
}

export default function ServicePage({ path }: { path: ServicePageKey }) {
  const page = servicePages[path];
  const others = (Object.keys(servicePages) as ServicePageKey[]).filter(p => p !== path);
  return (
    <MainLayout whatsappBar={{ label: page.ctaText, message: page.whatsappMessage, location: `${page.trackingLocation}_sticky` }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema(path)).replace(/</g, '\\u003c') }}
      />
      <section className="site-section bg-secondary text-white">
        <div className="site-shell">
          <nav aria-label="Trilha" className="mb-2 flex flex-wrap items-center text-sm text-slate-300">
            <Link href="/" className="inline-flex min-h-11 min-w-11 items-center pr-2 hover:text-white">Início</Link> <span aria-hidden="true" className="pr-2">›</span> <span>{page.serviceName}</span>
          </nav>
          <h1 className="text-3xl font-bold tracking-tight md:text-5xl">{page.h1}</h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-200">{page.intro}</p>
          <div className="mt-6">
            <ServiceWhatsAppCta text={page.ctaText} message={page.whatsappMessage} location={`${page.trackingLocation}_hero`} />
          </div>
        </div>
      </section>

      {page.prices && (
        <section className="site-section bg-slate-50">
          <div className="site-shell">
            <h2 className="text-2xl font-bold tracking-tight text-secondary md:text-3xl">{page.priceTitle}</h2>
            <table className="mt-6 w-full overflow-hidden rounded-xl border border-slate-200 bg-white text-left text-sm sm:text-base">
              <thead className="border-b border-slate-200 bg-slate-50 text-secondary">
                <tr>
                  <th scope="col" className="px-4 py-3">Serviço</th>
                  <th scope="col" className="px-4 py-3 text-right">Preço</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {page.prices.map(item => (
                  <tr key={item.name}>
                    <th scope="row" className="px-4 py-3 font-normal text-slate-700">{item.name}</th>
                    <td className="whitespace-nowrap px-4 py-3 text-right font-bold text-secondary">{item.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {page.priceNote && <p className="mt-4 text-sm text-slate-500">{page.priceNote}</p>}
          </div>
        </section>
      )}

      <section className="site-section bg-white">
        <div className="site-shell max-w-3xl space-y-10">
          {page.sections.map(section => (
            <Reveal key={section.title}>
              <h2 className="text-2xl font-bold tracking-tight text-secondary">{section.title}</h2>
              {section.paragraphs?.map(p => <p key={p} className="mt-3 text-slate-700">{p}</p>)}
              {section.links?.map(link => (
                <p key={link.href} className="mt-3">
                  <Link href={link.href} className="inline-flex min-h-11 items-center font-semibold text-red-800 underline underline-offset-4">{link.label}</Link>
                </p>
              ))}
              {section.items && (
                <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
                  {section.items.map(item => <li key={item}>{item}</li>)}
                </ul>
              )}
            </Reveal>
          ))}
        </div>
      </section>

      <section className="site-section bg-slate-50">
        <div className="site-shell max-w-3xl">
          <h2 className="text-2xl font-bold tracking-tight text-secondary">Perguntas frequentes</h2>
          <div className="mt-6 space-y-3">
            {page.faq.map(item => (
              <details key={item.q} className="rounded-xl border border-slate-200 bg-white">
                <summary className="cursor-pointer px-4 py-4 font-semibold text-secondary">{item.q}</summary>
                <p className="px-4 pb-4 text-slate-700">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section bg-secondary text-white">
        <div className="site-shell">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Fale com a Guardião pelo WhatsApp</h2>
          <p className="mt-3 text-slate-200">Atendemos Fortaleza e região metropolitana.</p>
          <div className="mt-6">
            <ServiceWhatsAppCta text={page.ctaText} message={page.whatsappMessage} location={`${page.trackingLocation}_final`} />
          </div>
          <nav aria-label="Outros serviços" className="mt-10 border-t border-white/20 pt-6">
            <h2 className="text-lg font-bold">Outros serviços</h2>
            <ul className="mt-2 flex flex-wrap gap-x-6 text-slate-200">
              {others.map(p => (
                <li key={p}><Link href={p} className="inline-flex min-h-11 items-center underline hover:text-white">{servicePages[p].serviceName}</Link></li>
              ))}
              <li><Link href="/#pricing" className="inline-flex min-h-11 items-center underline hover:text-white">Planos de manutenção</Link></li>
            </ul>
          </nav>
        </div>
      </section>
    </MainLayout>
  );
}
