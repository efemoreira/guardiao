import { CONTACT } from '@/lib/catalog';
import { SITE_LOGO, SITE_NAME, SITE_URL, sitePages } from '@/lib/siteMetadata';

const organizationId = `${SITE_URL}/#organizacao`;
const websiteId = `${SITE_URL}/#site`;
const serviceArea = [
  { "@type": "City", name: "Fortaleza" },
  { "@type": "Place", name: "Região Metropolitana de Fortaleza" },
];

export const businessGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: SITE_NAME,
      url: SITE_URL,
      logo: new URL(SITE_LOGO, SITE_URL).href,
      telephone: `+${CONTACT.whatsapp}`,
      email: CONTACT.email,
      areaServed: serviceArea,
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: "pt-BR",
      publisher: { "@id": organizationId },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#pagina`,
      url: SITE_URL,
      name: sitePages['/'].title,
      description: sitePages['/'].description,
      inLanguage: "pt-BR",
      isPartOf: { "@id": websiteId },
      about: { "@id": organizationId },
    },
    ...[
      { name: "Recarga de extintores", description: "Recarga executada por empresa parceira registrada no INMETRO." },
      { name: "Venda de extintores", description: "Orientação para escolher o tipo e a capacidade do extintor." },
      { name: "Inspeção de extintores", description: "Avaliação de equipamentos e orientação sobre manutenção." },
    ].map(service => ({
      "@type": "Service",
      ...service,
      url: `${SITE_URL}/#servicos`,
      provider: { "@id": organizationId },
      areaServed: serviceArea,
    })),
  ],
};

interface Plano {
  nome: string;
  inspecoes: number;
  recargas: number;
  preco: number;
  porExtintor: boolean;
  mesesAnuidade: number;
}

// Função para gerar esquema de planos com base nos planos disponíveis
export const getPlansSchema = (planos: Plano[]) => {
  const offers = planos.map((plano) => ({
    "@type": "Offer",
    "itemOffered": {
      "@type": "Service",
      "name": `Plano ${plano.nome}`,
      "provider": { "@id": organizationId },
      "areaServed": serviceArea,
      "description": `Plano de proteção contra incêndio com ${plano.inspecoes === Infinity ? 'inspeções ilimitadas' : plano.inspecoes + ' inspeções'} e ${plano.recargas} recargas inclusas por ano. ${plano.porExtintor ? `Preço mensal por extintor elegível; anuidade à vista de R$ ${plano.preco * plano.mesesAnuidade} por extintor.` : `Preço anual único por cliente; sem recarga inclusa.`}`
    },
    "price": plano.preco,
    "priceCurrency": "BRL",
    "priceSpecification": {
      "@type": "UnitPriceSpecification",
      "price": plano.preco,
      "priceCurrency": "BRL",
      "billingDuration": plano.porExtintor ? "P1M" : "P1Y",
      "referenceQuantity": { "@type": "QuantitativeValue", "value": 1, "unitText": plano.porExtintor ? "extintor" : "cliente" }
    },
    "url": `${SITE_URL}/#pricing`,
    "eligibleRegion": serviceArea,
    "seller": { "@id": organizationId }
  }));

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": offers.map((offer, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": offer
    }))
  };
};
