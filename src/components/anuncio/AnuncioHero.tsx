import Image from 'next/image';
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
      <div className="site-shell grid items-center gap-5 py-6 md:grid-cols-[1.1fr_1fr] md:gap-12 md:py-16">
        <div>
          <h1 className="text-balance text-3xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            {campaign ? 'Compra e recarga de extintores em Fortaleza' : 'Venda e recarga de extintores em Fortaleza'}
          </h1>
          <p className="mt-3 max-w-lg text-base leading-relaxed text-slate-200 md:mt-5 md:text-lg">
            {campaign
              ? 'Peça valores de extintores novos e recargas no mesmo orçamento. Se tiver uma foto da etiqueta, envie pelo WhatsApp.'
              : 'Compre extintores, agende uma inspeção ou organize a recarga e os vencimentos do seu imóvel.'}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 md:mt-7">
            <a
              href={generateWhatsAppLink(CONTACT.whatsapp, message)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick(campaign ? 'landing_hero' : 'home_hero')}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-green-700 px-5 py-2 font-bold text-white hover:bg-green-800 sm:w-auto"
            >
              <Icon icon="FaWhatsapp" />
              Pedir orçamento pelo WhatsApp
            </a>
            {campaign && <a href="#servicos" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 hover:text-red-200">Ver preços de recarga</a>}
          </div>
          {campaign && <p className="mt-2 text-sm text-slate-300">Também fazemos inspeção gratuita, conforme o local e a agenda.</p>}
        </div>
        <figure className="relative aspect-[2/1] overflow-hidden rounded-2xl bg-slate-800 sm:aspect-[16/10] md:aspect-[5/4]">
          <Image src={campaign ? '/img/servicos/inspecao-campanha-900.webp' : '/img/servicos/inspecao-ilustrativa-900.webp'} alt={campaign ? 'Técnica confere o manômetro de um extintor no hall de um prédio' : 'Técnico com prancheta observa um extintor na parede de um condomínio'} fill priority sizes="(min-width: 1152px) 500px, (min-width: 768px) 45vw, 100vw" className="object-cover object-center" />
          <figcaption className="absolute bottom-3 right-3 rounded bg-secondary px-2 py-1 text-sm text-white">Imagem ilustrativa</figcaption>
        </figure>
      </div>
    </section>
  );
}
