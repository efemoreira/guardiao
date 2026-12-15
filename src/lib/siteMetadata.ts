import type { Metadata } from 'next';
import { formatBRL, services } from './catalog';

const minimumRefillPrice = formatBRL(Math.min(...services.filter(s => s.name.startsWith('Recarga')).map(s => s.price)));

export const SITE_URL = 'https://guardiaoextintores.com.br';
export const SITE_NAME = 'Guardião Extintores';
export const SITE_LOGO = '/img/guardiao-marca.webp';

const inspectionImage = {
  url: '/img/servicos/inspecao-ilustrativa.webp',
  width: 1100,
  height: 881,
  alt: 'Ilustração de inspeção de extintor em condomínio',
};

export interface PageInfo {
  title: string;
  description: string;
  image?: { url: string; width: number; height: number; alt: string };
  noindex?: boolean;
  updated?: string;
}

export const sitePages = {
  '/': {
    title: 'Venda e recarga de extintores em Fortaleza',
    description: 'Compre extintores, solicite recarga ou agende uma inspeção em Fortaleza e região metropolitana. Compare os planos e peça orçamento pelo WhatsApp.',
    image: inspectionImage,
    updated: '2026-12-14',
  },
  '/anuncio': {
    title: 'Compra e recarga de extintores em Fortaleza',
    description: 'Veja preços de recarga e peça orçamento de extintores novos pelo WhatsApp em Fortaleza e região metropolitana.',
    image: {
      ...inspectionImage,
      url: '/img/servicos/inspecao-campanha.webp',
      alt: 'Ilustração de técnica verificando o manômetro de um extintor',
    },
    // Landing de anúncios: duplica a intenção da home, então fica fora do índice e do sitemap.
    noindex: true,
  },
  '/venda-de-extintores-fortaleza': {
    title: 'Venda de extintores em Fortaleza: ABC, BC, CO2 e água',
    description: 'Compre extintores novos em Fortaleza: saiba qual tipo escolher (ABC, BC, CO2 ou água), a capacidade certa e peça orçamento pelo WhatsApp.',
    image: {
      url: '/img/servicos/venda-ilustrativa.webp',
      width: 800,
      height: 451,
      alt: 'Ilustração de extintores novos para venda',
    },
    updated: '2026-12-09',
  },
  '/orcamento': {
    title: 'Orçamento de extintores em Fortaleza',
    description: 'Peça orçamento de compra, recarga, inspeção ou plano de manutenção de extintores em Fortaleza. Envie seu pedido pelo WhatsApp.',
    updated: '2026-12-09',
  },
  '/recarga-de-extintores-fortaleza': {
    title: `Recarga de extintores Fortaleza: desde ${minimumRefillPrice.replace(',00', '')}`,
    description: 'Confira preços de recarga ABC, BC, CO₂ e água. Retirada e devolução a combinar em Fortaleza e região. Serviço via parceiro registrado no INMETRO. Peça orçamento.',
    image: inspectionImage,
    updated: '2026-12-14',
  },
  '/inspecao-e-manutencao-de-extintores': {
    title: 'Inspeção e manutenção de extintores em Fortaleza',
    description: 'Inspeção gratuita de extintores com laudo em Fortaleza: validade, pressão, lacre e sinalização. Recarga, placas e planos de manutenção.',
    image: inspectionImage,
    updated: '2026-12-14',
  },
  '/certificado-de-conformidade-cbmce': {
    title: 'Extintores para o Certificado de Conformidade do CBMCE',
    description: 'Prepare os extintores para a vistoria do Corpo de Bombeiros do Ceará: recarga, placas, demarcação de solo e assessoria de Certificado de Conformidade.',
    image: inspectionImage,
    updated: '2026-12-14',
  },
  '/extintores-para-condominios-fortaleza': {
    title: 'Manutenção de extintores para condomínios em Fortaleza',
    description: 'Inspeção, recarga e controle de vencimentos para síndicos e administradoras em Fortaleza. Compare serviços avulsos e planos e peça uma proposta.',
    image: inspectionImage,
    updated: '2026-12-14',
  },
  '/privacidade': {
    title: 'Política de Privacidade',
    description: 'Saiba como a Guardião Extintores usa e protege dados pessoais no site e no atendimento.',
  },
  '/termos': {
    title: 'Termos de Serviço',
    description: 'Consulte as condições de uso do site e das informações comerciais da Guardião Extintores.',
  },
  '/cookies': {
    title: 'Política de Cookies',
    description: 'Entenda como a Guardião Extintores usa cookies e como alterar suas preferências no site.',
  },
} satisfies Record<string, PageInfo>;

export function isIndexable(path: keyof typeof sitePages) {
  const page: PageInfo = sitePages[path];
  return !page.noindex;
}

export function pageUrl(path: string) {
  return path === '/' ? SITE_URL : new URL(path, SITE_URL).href;
}

export function pageMetadata(path: keyof typeof sitePages): Metadata {
  const page = sitePages[path];
  const title = `${page.title} | ${SITE_NAME}`;
  const description = page.description;
  const url = pageUrl(path);
  const image = 'image' in page ? page.image : { url: SITE_LOGO, alt: SITE_NAME };
  return {
    title,
    description,
    alternates: { canonical: url },
    ...(isIndexable(path) ? {} : { robots: { index: false, follow: true } }),
    openGraph: {
      type: 'website',
      locale: 'pt_BR',
      siteName: SITE_NAME,
      url,
      title,
      description,
      images: [image],
    },
    twitter: {
      card: 'image' in page ? 'summary_large_image' : 'summary',
      title,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}
