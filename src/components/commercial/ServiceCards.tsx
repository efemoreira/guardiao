import Image from 'next/image';
import Link from 'next/link';
import Reveal from '../shared/Reveal';
import { CONTACT } from '@/lib/catalog';
import { trackWhatsAppClick } from '@/lib/analytics';
import { generateWhatsAppLink } from '@/lib/utils/utils';
import { Icon } from '@/utils/IconUtil';

const services: { title: string; description: string; tip: string; image: string; key: string; page?: string; action: string; message: string }[] = [
  {
    title: 'Recarregar extintores',
    description: 'Para equipamentos usados ou com manutenção vencida. A equipe confirma se a recarga é indicada.',
    tip: 'Se puder, envie uma foto da etiqueta.',
    image: '/img/servicos/recarga-ilustrativa-640.webp',
    key: 'recarga',
    page: '/recarga-de-extintores-fortaleza',
    action: 'Cotar recarga',
    message: 'Gostaria de um orçamento de recarga para meus extintores.',
  },
  {
    title: 'Comprar extintores novos',
    description: 'Para equipar um imóvel ou substituir extintores. A equipe orienta sobre tipo e capacidade.',
    tip: 'Informe o tipo de imóvel e a quantidade, se souber.',
    image: '/img/servicos/venda-ilustrativa-640.webp',
    key: 'compra',
    page: '/venda-de-extintores-fortaleza',
    action: 'Cotar extintores novos',
    message: 'Gostaria de um orçamento para comprar extintores novos.',
  },
  {
    title: 'Inspecionar extintores',
    description: 'Para saber quais equipamentos precisam de recarga, troca ou outro serviço.',
    tip: 'Informe a cidade e o bairro para consultar a agenda.',
    image: '/img/servicos/inspecao-cartao-640.webp',
    key: 'inspecao',
    page: '/inspecao-e-manutencao-de-extintores',
    action: 'Solicitar inspeção',
    message: 'Gostaria de consultar a disponibilidade de inspeção para meus extintores.',
  },
];

export default function ServiceCards() {
  return (
    <section id="servicos" className="site-section bg-slate-50" aria-labelledby="servicos-titulo">
      <div className="site-shell">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="servicos-titulo" className="text-3xl font-bold tracking-tight text-secondary md:text-4xl">Como podemos ajudar?</h2>
          </div>
          <a href="#services" className="font-semibold text-red-800 underline underline-offset-4">Ver tabela de preços avulsos</a>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal as="article" key={service.key} delay={index * 0.1} className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white md:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)] lg:flex lg:flex-col">
              <div className="relative aspect-video bg-slate-100 md:aspect-auto lg:aspect-video">
                <Image src={service.image} alt="" fill sizes="(min-width: 1152px) 355px, (min-width: 768px) 33vw, 100vw" className="object-cover object-[center_35%]" />
              </div>
              <div className="flex min-w-0 flex-1 flex-col px-5 pt-5 pb-3">
                <h3 className="text-xl font-bold text-secondary">
                  {service.page ? <Link href={service.page} className="hover:text-red-800 hover:underline">{service.title}</Link> : service.title}
                </h3>
                <p className="mb-4 mt-2 text-slate-600">{service.description}</p>
                <p className="mb-4 mt-auto border-t border-slate-200 pt-3 text-sm text-slate-600">{service.tip}</p>
                <div className="grid gap-1 md:flex md:flex-wrap md:items-center md:gap-x-4 lg:grid">
                  <a
                    href={generateWhatsAppLink(CONTACT.whatsapp, `Olá! Vim pelo site da Guardião. ${service.message}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${service.action} pelo WhatsApp`}
                    onClick={() => trackWhatsAppClick(`home_service_${service.key}`)}
                    className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-green-700 px-3 py-2 text-center font-semibold text-white hover:bg-green-800"
                  >
                    <Icon icon="FaWhatsapp" className="shrink-0" />
                    {service.action}
                  </a>
                  <Link
                    href={`/orcamento?servico=${service.key}`}
                    aria-label={`Detalhar pedido para ${service.title.toLowerCase()}`}
                    className="flex min-h-11 items-center justify-center font-semibold text-slate-700 underline underline-offset-4 hover:text-secondary"
                  >
                    Detalhar pedido
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-5 rounded-xl border border-slate-200 bg-white px-5 py-3">
          <div>
            <h3 className="font-bold text-secondary">Precisa acompanhar vencimentos o ano todo?</h3>
            <p className="mt-1 text-sm text-slate-600">Compare os planos de acompanhamento, inspeção e recarga.</p>
          </div>
          <a href="#pricing" className="inline-flex min-h-11 items-center font-semibold text-red-800 underline underline-offset-4">Comparar planos</a>
        </div>
      </div>
    </section>
  );
}
