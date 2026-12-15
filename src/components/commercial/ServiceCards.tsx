import Image from 'next/image';
import Link from 'next/link';
import Reveal from '../shared/Reveal';
import { CONTACT } from '@/lib/catalog';
import { trackWhatsAppClick } from '@/lib/analytics';
import { generateWhatsAppLink } from '@/lib/utils/utils';
import { Icon } from '@/utils/IconUtil';

const services: { title: string; description: string; image: string; key: string; page: string; action: string; message: string }[] = [
  {
    title: 'Recarregar extintores',
    description: 'Para equipamentos usados ou com manutenção vencida. A equipe confirma se a recarga é indicada.',
    image: '/img/servicos/recarga-ilustrativa-640.webp',
    key: 'recarga',
    page: '/recarga-de-extintores-fortaleza',
    action: 'Cotar recarga',
    message: 'Gostaria de um orçamento de recarga para meus extintores.',
  },
  {
    title: 'Comprar extintores novos',
    description: 'Para equipar um imóvel ou substituir extintores. A equipe orienta sobre tipo e capacidade.',
    image: '/img/servicos/venda-ilustrativa-640.webp',
    key: 'compra',
    page: '/venda-de-extintores-fortaleza',
    action: 'Cotar extintores novos',
    message: 'Gostaria de um orçamento para comprar extintores novos.',
  },
  {
    title: 'Inspecionar extintores',
    description: 'Para saber quais equipamentos precisam de recarga, troca ou outro serviço.',
    image: '/img/servicos/inspecao-cartao-640.webp',
    key: 'inspecao',
    page: '/inspecao-e-manutencao-de-extintores',
    action: 'Solicitar inspeção',
    message: 'Gostaria de consultar a disponibilidade de inspeção para meus extintores.',
  },
];

// Cartões compactos: foto à esquerda (menor), título que leva à página do serviço e um único CTA de WhatsApp.
export default function ServiceCards() {
  return (
    <section id="servicos" className="site-section bg-slate-50" aria-labelledby="servicos-titulo">
      <div className="site-shell">
        <h2 id="servicos-titulo" className="mb-4 text-2xl font-bold tracking-tight text-secondary md:mb-7 md:text-4xl">Como podemos ajudar?</h2>
        <div className="grid gap-3 md:gap-5 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal as="article" key={service.key} delay={index * 0.1} className="grid grid-cols-[6rem_minmax(0,1fr)] overflow-hidden rounded-2xl border border-slate-200 bg-white md:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)] lg:flex lg:flex-col">
              <div className="relative bg-slate-100 md:aspect-auto lg:aspect-video">
                <Image src={service.image} alt="" fill sizes="(min-width: 1152px) 355px, (min-width: 768px) 33vw, 96px" className="object-cover object-[center_35%]" />
              </div>
              <div className="flex min-w-0 flex-1 flex-col px-4 pb-3 pt-1 md:px-5 md:pt-3">
                <h3 className="text-lg font-bold text-secondary">
                  <Link href={service.page} className="inline-flex min-h-11 items-center hover:text-red-800 hover:underline">{service.title}</Link>
                </h3>
                <p className="mb-3 text-slate-600">{service.description}</p>
                <a
                  href={generateWhatsAppLink(CONTACT.whatsapp, `Olá! Vim pelo site da Guardião. ${service.message}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${service.action} pelo WhatsApp`}
                  onClick={() => trackWhatsAppClick(`home_service_${service.key}`)}
                  className="mt-auto flex min-h-11 items-center justify-center gap-2 rounded-lg bg-green-700 px-3 py-2 text-center font-semibold text-white hover:bg-green-800"
                >
                  <Icon icon="FaWhatsapp" className="shrink-0" />
                  {service.action}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 text-slate-700">
          É síndico ou administrador?{' '}
          <Link href="/extintores-para-condominios-fortaleza" className="inline-flex min-h-11 items-center font-semibold text-red-800 underline underline-offset-4">Veja a manutenção de extintores para condomínios</Link>.
        </p>
      </div>
    </section>
  );
}
