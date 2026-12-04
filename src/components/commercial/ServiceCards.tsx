import Image from 'next/image';
import Link from 'next/link';
import { CONTACT } from '@/lib/catalog';
import { trackWhatsAppClick } from '@/lib/analytics';
import { generateWhatsAppLink } from '@/lib/utils/utils';
import { Icon } from '@/utils/IconUtil';

const services = [
  {
    title: 'Recarga de extintores',
    description: 'Consulte o valor pelo tipo e pela capacidade do seu equipamento.',
    image: '/img/servicos/recarga-ilustrativa.webp',
    key: 'recarga',
    action: 'Cotar recarga',
    message: 'Gostaria de um orçamento de recarga para meus extintores.',
  },
  {
    title: 'Extintores novos',
    description: 'Peça ajuda para escolher os equipamentos para o seu imóvel.',
    image: '/img/servicos/venda-ilustrativa.webp',
    key: 'compra',
    action: 'Cotar extintores novos',
    message: 'Gostaria de um orçamento para comprar extintores novos.',
  },
  {
    title: 'Inspeção de extintores',
    description: 'Confira o estado dos equipamentos e descubra o que precisa de manutenção.',
    image: '/img/servicos/inspecao-ilustrativa.webp',
    key: 'inspecao',
    action: 'Solicitar inspeção',
    message: 'Gostaria de consultar a disponibilidade de inspeção para meus extintores.',
  },
];

export default function ServiceCards() {
  return (
    <section id="servicos" className="bg-slate-50 py-12 md:py-16" aria-labelledby="servicos-titulo">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <h2 id="servicos-titulo" className="text-3xl font-bold tracking-tight text-secondary md:text-4xl">Como podemos ajudar?</h2>
          <a href="#services" className="font-semibold text-red-800 underline underline-offset-4">Ver tabela de preços avulsos</a>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(service => (
            <article key={service.key} className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="relative aspect-[16/9] bg-slate-100">
                <Image src={service.image} alt="" fill sizes="(min-width: 1152px) 355px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-xl font-bold text-secondary">{service.title}</h3>
                <p className="mb-4 mt-2 text-slate-600">{service.description}</p>
                <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1">
                  <a
                    href={generateWhatsAppLink(CONTACT.whatsapp, `Olá! Vim pelo site da Guardião. ${service.message}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${service.action} pelo WhatsApp`}
                    onClick={() => trackWhatsAppClick(`home_service_${service.key}`)}
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-green-700 px-3 font-semibold text-white hover:bg-green-800"
                  >
                    <Icon icon="FaWhatsapp" />
                    {service.action}
                  </a>
                  <Link
                    href={`/orcamento?servico=${service.key}`}
                    aria-label={`Detalhar pedido de ${service.title.toLowerCase()}`}
                    className="inline-flex min-h-11 items-center font-semibold text-red-800 underline underline-offset-4"
                  >
                    Detalhar pedido
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
