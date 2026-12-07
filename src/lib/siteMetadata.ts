import type { Metadata } from 'next';

export const SITE_URL = 'https://guardiaoextintores.com.br';
export const SITE_NAME = 'Guardião Extintores';
export const SITE_LOGO = '/img/guardiao-marca.webp';

const inspectionImage = {
  url: '/img/servicos/inspecao-ilustrativa.webp',
  width: 1100,
  height: 881,
  alt: 'Ilustração de inspeção de extintor em condomínio',
};

export const sitePages = {
  '/': {
    title: 'Venda e recarga de extintores em Fortaleza',
    description: 'Compre extintores, solicite recarga ou agende uma inspeção em Fortaleza e região metropolitana. Compare os planos e peça orçamento pelo WhatsApp.',
    image: inspectionImage,
  },
  '/anuncio': {
    title: 'Inspeção gratuita de extintores em Fortaleza',
    description: 'Saiba quais extintores precisam de manutenção. Consulte pelo WhatsApp a disponibilidade da inspeção gratuita em Fortaleza e região metropolitana.',
    image: {
      ...inspectionImage,
      url: '/img/servicos/inspecao-campanha.webp',
      alt: 'Ilustração de técnica verificando o manômetro de um extintor',
    },
  },
  '/orcamento': {
    title: 'Orçamento de extintores em Fortaleza',
    description: 'Peça orçamento de compra, recarga, inspeção ou plano de manutenção de extintores em Fortaleza. Envie seu pedido pelo WhatsApp.',
  },
  '/recarga-de-extintores-fortaleza': {
    title: 'Recarga de extintores em Fortaleza: preços',
    description: 'Recarga de extintor ABC, BC, CO2 e água em Fortaleza a partir de R$ 70, com selo INMETRO, nota e laudo. Retirada no local. Peça pelo WhatsApp.',
    image: inspectionImage,
  },
  '/inspecao-e-manutencao-de-extintores': {
    title: 'Inspeção e manutenção de extintores em Fortaleza',
    description: 'Inspeção gratuita de extintores com laudo em Fortaleza: validade, pressão, lacre e sinalização. Recarga, placas e planos de manutenção.',
    image: inspectionImage,
  },
  '/certificado-de-conformidade-cbmce': {
    title: 'Extintores para o Certificado de Conformidade do CBMCE',
    description: 'Prepare os extintores para a vistoria do Corpo de Bombeiros do Ceará: recarga, placas, demarcação de solo e assessoria de Certificado de Conformidade.',
    image: inspectionImage,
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
} satisfies Record<string, { title: string; description: string; image?: { url: string; width: number; height: number; alt: string } }>;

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
