export interface NavItem {
  id: string;
  label: string;
  type: 'section' | 'page';
  path?: string;
}

export interface Logo {
  text: string;
  subtext?: string;
  path: string;
}

export interface ContactInfo {
  text: string;
  phone: string;
  icon: string;
}

export interface NavbarStrings {
  items: NavItem[];
  logo: Logo;
  contactInfo: ContactInfo;
}

export const navbarStrings: NavbarStrings = {
  items: [
    { id: 'servicos', label: 'Serviços', type: 'section' },
    { id: 'pricing', label: 'Planos', type: 'section' },
    { id: 'how-it-works', label: 'Como funciona', type: 'section' },
    { id: 'about', label: 'Sobre', type: 'section' },
    { id: 'faq', label: 'Dúvidas', type: 'section' },
  ],
  logo: {
    text: 'Guardião',
    subtext: 'Extintores',
    path: '/'
  },
  contactInfo: {
    text: 'Precisa de ajuda?',
    phone: '(85) 98804-0691',
    icon: 'FaShieldAlt'
  }
};