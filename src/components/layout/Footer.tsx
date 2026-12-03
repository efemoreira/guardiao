import { PREFERENCES_EVENT } from '@/lib/consent';
import React from 'react';
import { Icon } from '../../utils/IconUtil';
import Link from 'next/link';
import BrandMark from '../shared/BrandMark';
import { footerStrings } from '../../lib/defaultStrings/footerStrings';
import { generateWhatsAppLink } from '../../lib/utils/utils';
import { trackWhatsAppClick } from '../../lib/analytics';

// Definição dos tipos para as props do Footer
interface SocialMediaLink {
  platform: string;
  url: string;
  icon: string;
}

interface ContactInfo {
  address: string;
  phone: string;
  email: string;
}

interface FooterLink {
  text: string;
  url: string;
}

interface FooterColumnProps {
  title: string;
  links: FooterLink[];
}

interface CopyrightInfo {
  companyName: string;
  cnpj?: string;
  links: FooterLink[];
}

interface FooterProps {
  showContactColumn?: boolean;
  showServicesColumn?: boolean;
  showQuickLinksColumn?: boolean;
  showNewsletterColumn?: boolean;
  contactInfo?: ContactInfo;
  socialMediaLinks?: SocialMediaLink[];
  servicesColumn?: FooterColumnProps;
  quickLinksColumn?: FooterColumnProps;
  newsletterTitle?: string;
  newsletterText?: string;
  newsletterPlaceholder?: string;
  copyright?: CopyrightInfo;
  customColumns?: React.ReactNode[];
  backgroundImage?: string; // URL da imagem de fundo
}

// Componentes auxiliares para cada seção do Footer
const SocialMediaLinks: React.FC<{ links: SocialMediaLink[] }> = ({ links }) => (
  <div className="flex justify-center gap-4">
    {links.map((link, index) => (
      <a
        key={index}
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 rounded-full border-2 border-gray-600 flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-300 hover:scale-110 hover:-translate-y-1"
        title={`Siga-nos no ${link.platform}`}
      >
        <Icon icon={link.icon} className="text-lg" />
      </a>
    ))}
  </div>
);

const ContactSection: React.FC<{ contactInfo: ContactInfo; socialMediaLinks: SocialMediaLink[] }> = ({ 
  contactInfo, 
  socialMediaLinks 
}) => (
  <div className="text-center w-full max-w-2xl mx-auto">
    <h4 className="text-2xl font-bold mb-8">Entre em Contato</h4>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="flex flex-col items-center">
        <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-3">
          <Icon icon="FaMapMarkerAlt" className="text-white text-lg" />
        </div>
        <p className="font-semibold">Localização</p>
        <p className="text-gray-300">{contactInfo.address}</p>
      </div>
      <div className="flex flex-col items-center">
        <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-3">
          <Icon icon="FaPhoneAlt" className="text-white text-lg" />
        </div>
        <p className="font-semibold">Telefone</p>
        <a
          href={generateWhatsAppLink(contactInfo.phone, "Olá! Gostaria de saber mais sobre os serviços da Guardião Extintores.")}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick('footer_phone')}
          className="text-gray-300 hover:text-red-300 transition-colors"
        >
          {contactInfo.phone}
        </a>
      </div>
      <div className="flex flex-col items-center">
        <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-3">
          <Icon icon="FaEnvelope" className="text-white text-lg" />
        </div>
        <p className="font-semibold">Email</p>
        <a className="break-all text-gray-300 underline" href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
      </div>
    </div>
    <div className="border-t border-gray-700 pt-6">
      <h5 className="text-lg font-semibold mb-4">Converse com a equipe</h5>
      <SocialMediaLinks links={socialMediaLinks} />
    </div>
  </div>
);

const LinksColumn: React.FC<FooterColumnProps> = ({ title, links }) => (
  <div>
    <h4 className="text-xl font-bold mb-4">{title}</h4>
    {links.map((link, index) => (
      <Link 
        key={index} 
        href={link.url} 
        className="block py-2 text-white hover:text-red-300 transition-colors"
      >
        {link.text}
      </Link>
    ))}
  </div>
);

const NewsletterSection: React.FC<{ title: string; text: string; placeholder: string }> = ({ 
  title, 
  text, 
  placeholder 
}) => (
  <div>
    <h4 className="text-xl font-bold mb-4">{title}</h4>
    <p className="mb-4">{text}</p>
    <form className="relative">
      <input
        type="email"
        placeholder={placeholder}
        className="w-full py-3 px-4 bg-white text-secondary rounded-md focus:outline-none"
      />
      <button
        type="submit"
        className="absolute right-0 top-0 bg-primary h-full px-4 rounded-r-md flex items-center justify-center hover:bg-opacity-90"
      >
        <Icon icon="FaPaperPlane" />
      </button>
    </form>
  </div>
);

const CopyrightSection: React.FC<{ copyright: CopyrightInfo }> = ({ copyright }) => (
  <div className="py-4 border-t border-gray-700" style={{ position: 'relative', zIndex: 2 }}>
    <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
      <div className="mb-4 text-center md:mb-0 md:text-left">
        <Link href="/" className="mb-2 inline-flex items-center gap-2 text-red-300 hover:underline">
          <BrandMark className="size-10 shrink-0 rounded-md" />
          {copyright.companyName}
        </Link>
        <p>&copy; {new Date().getFullYear()} Todos os Direitos Reservados.</p>
        {copyright.cnpj && (
          <p className="text-sm text-gray-400">FELIPE SILVA MOREIRA · Faço por Você - Serviços · CNPJ: {copyright.cnpj}</p>
        )}
      </div>
      <div className="flex flex-wrap justify-center">
        <button type="button" onClick={() => window.dispatchEvent(new Event(PREFERENCES_EVENT))} className="mx-2 underline hover:text-red-300">Preferências de cookies</button>
        {copyright.links.map((link, index) => (
          <Link key={index} href={link.url} className="mx-2 hover:text-red-300 transition-colors">
            {link.text}
          </Link>
        ))}
      </div>
    </div>
  </div>
);

const defaultFooterProps: Required<FooterProps> = {
  showContactColumn: footerStrings.showContactColumn,
  showServicesColumn: footerStrings.showServicesColumn,
  showQuickLinksColumn: footerStrings.showQuickLinksColumn,
  showNewsletterColumn: footerStrings.showNewsletterColumn,
  contactInfo: footerStrings.contactInfo,
  socialMediaLinks: footerStrings.socialMediaLinks,
  servicesColumn: footerStrings.servicesColumn,
  quickLinksColumn: footerStrings.quickLinksColumn,
  newsletterTitle: footerStrings.newsletterTitle,
  newsletterText: footerStrings.newsletterText,
  newsletterPlaceholder: footerStrings.newsletterPlaceholder,
  copyright: footerStrings.copyright,
  customColumns: [],
  backgroundImage: footerStrings.backgroundImage
};

// Ajusta o número de colunas no grid com base no número de colunas visíveis
const getGridColumnsClass = (columnsCount: number): string => {
  switch (columnsCount) {
    case 0:
      return "";
    case 1:
      return "w-full flex justify-center"; // Uma coluna ocupa toda a largura como linha
    case 2:
      return "grid grid-cols-1 md:grid-cols-2";
    case 3:
      return "grid grid-cols-1 md:grid-cols-3";
    case 4:
    default:
      return "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4";
  }
};

// Componente Footer principal
const Footer: React.FC<FooterProps> = (props) => {
  // Mesclar props fornecidas com valores padrão
  const footerProps = { ...defaultFooterProps, ...props };
  
  // Determinar quais colunas estão ativas
  // Para ativar outras colunas, altere os valores em footerStrings.ts:
  // - showServicesColumn: true (para mostrar coluna de serviços)
  // - showQuickLinksColumn: true (para mostrar coluna de links úteis)  
  // - showNewsletterColumn: true (para mostrar coluna de newsletter)
  const columns: React.ReactNode[] = [];
  
  if (footerProps.showContactColumn) {
    columns.push(
      <ContactSection 
        key="contact"
        contactInfo={footerProps.contactInfo} 
        socialMediaLinks={footerProps.socialMediaLinks} 
      />
    );
  }
  
  if (footerProps.showServicesColumn) {
    columns.push(
      <LinksColumn 
        key="services"
        title={footerProps.servicesColumn.title}
        links={footerProps.servicesColumn.links} 
      />
    );
  }
  
  if (footerProps.showQuickLinksColumn) {
    columns.push(
      <LinksColumn 
        key="quick-links"
        title={footerProps.quickLinksColumn.title}
        links={footerProps.quickLinksColumn.links} 
      />
    );
  }
  
  if (footerProps.showNewsletterColumn) {
    columns.push(
      <NewsletterSection 
        key="newsletter"
        title={footerProps.newsletterTitle}
        text={footerProps.newsletterText}
        placeholder={footerProps.newsletterPlaceholder}
      />
    );
  }
  
  // Adicionar colunas personalizadas, se houver
  if (footerProps.customColumns && footerProps.customColumns.length > 0) {
    columns.push(...footerProps.customColumns);
  }
  
  // Determinar a classe de grade com base no número de colunas
  const gridClass = getGridColumnsClass(columns.length);
  
  // Se não houver colunas, apenas exibir o copyright
  const showColumnsSection = columns.length > 0;
  
  // Estilos para o background do footer
  const backgroundStyle = footerProps.backgroundImage 
    ? { 
        backgroundImage: `url(${footerProps.backgroundImage})`, 
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        position: 'relative',
      }
    : {};
  
  return (
    <footer 
      className={`bg-secondary text-white pt-10`}
      style={{
        ...backgroundStyle,
        position: 'relative', // Usar sem cast, já que é um valor válido CSS
      }}
    >
      {footerProps.backgroundImage && (
        <div 
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(9, 30, 62, 0.582)',
            zIndex: 1,
          }}
        />
      )}
      {showColumnsSection && (
        <div className="container mx-auto px-4" style={{ position: 'relative', zIndex: 2 }}>
          <div className={`${gridClass} ${columns.length > 1 ? 'gap-8' : ''} py-8`}>
            {columns}
          </div>
        </div>
      )}
      <CopyrightSection copyright={footerProps.copyright} />
    </footer>
  );
};

export default Footer;
