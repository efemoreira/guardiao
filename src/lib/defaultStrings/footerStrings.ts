export interface SocialMediaLink {
  platform: string;
  url: string;
  icon: string;
}

export interface ContactInfo {
  address: string;
  phone: string;
  email: string;
}

export interface FooterLink {
  text: string;
  url: string;
}

export interface FooterColumnProps {
  title: string;
  links: FooterLink[];
}

export interface CopyrightInfo {
  companyName: string;
  cnpj?: string;
  links: FooterLink[];
}

export interface FooterStrings {
  showContactColumn: boolean;
  showServicesColumn: boolean;
  showQuickLinksColumn: boolean;
  showNewsletterColumn: boolean;
  contactInfo: ContactInfo;
  socialMediaLinks: SocialMediaLink[];
  servicesColumn: FooterColumnProps;
  quickLinksColumn: FooterColumnProps;
  newsletterTitle: string;
  newsletterText: string;
  newsletterPlaceholder: string;
  copyright: CopyrightInfo;
  backgroundImage: string;
}

export const footerStrings: FooterStrings = {
  showContactColumn: true,
  showServicesColumn: true,
  showQuickLinksColumn: true,
  showNewsletterColumn: false, // Desabilitado temporariamente - conteúdo em desenvolvimento
  contactInfo: {
    address: "Fortaleza, CE",
    phone: "(85) 98804-0691",
    email: "contato@guardiaoextintores.com.br"
  },
  socialMediaLinks: [
    { platform: "WhatsApp", url: "https://wa.me/5585988040691", icon: "FaWhatsapp" },
  ],
  servicesColumn: {
    title: "Nossos Serviços",
    links: [
      { text: "Inspeção de Extintores", url: "/inspecao-e-manutencao-de-extintores" },
      { text: "Recarga de Extintores", url: "/recarga-de-extintores-fortaleza" },
      { text: "Certificado CBMCE", url: "/certificado-de-conformidade-cbmce" },
      { text: "Venda de Extintores", url: "/venda-de-extintores-fortaleza" },
      { text: "Sinalização de Segurança", url: "/#services" },
      { text: "Treinamento de Incêndio", url: "/#services" },
      { text: "Visita Consultiva", url: "/#services" }
    ]
  },
  quickLinksColumn: {
    title: "Links Úteis",
    links: [
      { text: "Sobre Nós", url: "/#about" },
      { text: "Planos", url: "/#pricing" },
      { text: "Como Funciona", url: "/#how-it-works" },
      { text: "Política de Privacidade", url: "/privacidade" },
      { text: "Termos de Serviço", url: "/termos" }
    ]
  },
  newsletterTitle: "Newsletter",
  newsletterText: "Em breve: Newsletter com dicas de prevenção contra incêndio e atualizações sobre normas de segurança",
  newsletterPlaceholder: "Seu Email",
  copyright: {
    companyName: "Guardião Extintores",
    cnpj: "17.078.739/0001-19",
    links: [
      { text: "Política de Privacidade", url: "/privacidade" },
      { text: "Termos de Serviço", url: "/termos" },
      { text: "Política de Cookies", url: "/cookies" }
    ]
  },
  backgroundImage: "/img/map.png"
};