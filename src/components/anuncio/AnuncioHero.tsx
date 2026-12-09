import Image from 'next/image';
import Link from 'next/link';
import { landingHeroStrings } from '@/lib/defaultStrings/landingHeroStrings';
import { CONTACT } from '@/lib/catalog';
import { trackWhatsAppClick } from '@/lib/analytics';
import { generateWhatsAppLink } from '@/lib/utils/utils';
import { Icon } from '@/utils/IconUtil';

export default function LandingHero({ campaign = false }: { campaign?: boolean }) {
  const message = campaign
    ? landingHeroStrings.message
    : 'Olá! Vim pelo site da Guardião e gostaria de pedir um orçamento de extintores.';
  return (
    <section className="bg-secondary text-white">
      <div className="site-shell grid items-center gap-8 py-9 md:grid-cols-[1.1fr_1fr] md:gap-12 md:py-16">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-red-300">{landingHeroStrings.subtitle}</p>
          <h1 className="text-balance text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            {campaign ? 'Compra e recarga de extintores em Fortaleza' : 'Venda e recarga de extintores em Fortaleza'}
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-200">
            {campaign
              ? 'Peça valores para extintores novos e recargas no mesmo orçamento. Se tiver uma foto da etiqueta, envie pelo WhatsApp para a equipe conferir o modelo.'
              : 'Compre extintores, agende uma inspeção ou organize a recarga e os vencimentos do seu imóvel.'}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={generateWhatsAppLink(CONTACT.whatsapp, message)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick(campaign ? 'landing_hero' : 'home_hero')}
              className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-green-700 px-5 py-2 font-bold text-white hover:bg-green-800"
            >
              <Icon icon="FaWhatsapp" />
              Pedir orçamento pelo WhatsApp
            </a>
            {campaign ? (
              <a href="#servicos" className="inline-flex min-h-12 items-center rounded-lg border border-white/40 px-5 font-semibold hover:bg-white/10">Ver preços de recarga</a>
            ) : (
              <Link href="/orcamento" className="inline-flex min-h-12 items-center rounded-lg border border-white/35 px-5 font-semibold hover:bg-white/10">
                Detalhar meu pedido
              </Link>
            )}
          </div>
          {campaign && <p className="mt-4 text-sm text-slate-300">Também fazemos inspeção gratuita, conforme o local e a agenda.</p>}
        </div>
        <figure className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-slate-800 md:aspect-[5/4]">
          <Image src={campaign ? '/img/servicos/inspecao-campanha-900.webp' : '/img/servicos/inspecao-ilustrativa-900.webp'} alt={campaign ? 'Técnica confere o manômetro de um extintor no hall de um prédio' : 'Técnico com prancheta observa um extintor na parede de um condomínio'} fill priority sizes="(min-width: 1152px) 500px, (min-width: 768px) 45vw, 100vw" className="object-cover object-center" />
          <figcaption className="absolute bottom-3 right-3 rounded bg-secondary px-2 py-1 text-xs text-white">Imagem ilustrativa</figcaption>
        </figure>
      </div>
    </section>
  );
}
