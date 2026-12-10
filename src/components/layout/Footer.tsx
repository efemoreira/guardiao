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
  <div className="col-span-2 min-w-0 md:col-span-1">
    <h2 className="mb-2 text-lg font-bold">Entre em contato</h2>
    <address className="space-y-1 not-italic text-slate-200">
      <p className="flex min-h-8 items-center gap-3"><Icon icon="FaMapMarkerAlt" className="shrink-0 text-red-200" />{contactInfo.address}</p>
      <a
        href={generateWhatsAppLink(contactInfo.phone, 'Olá! Gostaria de saber mais sobre os serviços da Guardião Extintores.')}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick('footer_phone')}
        className="flex min-h-11 items-center gap-3 underline underline-offset-4 hover:text-white"
      >
        <Icon icon="FaWhatsapp" className="shrink-0 text-red-200" />{contactInfo.phone}
      </a>
      <a className="flex min-h-11 items-center gap-3 underline underline-offset-4 hover:text-white" href={`mailto:${contactInfo.email}`}>
        <Icon icon="FaEnvelope" className="shrink-0 text-red-200" /><span className="min-w-0 break-words">{contactInfo.email}</span>
      </a>
    </address>
    {socialMediaLinks.some(link => link.platform !== 'WhatsApp') && (
      <div className="mt-4"><SocialMediaLinks links={socialMediaLinks.filter(link => link.platform !== 'WhatsApp')} /></div>
    )}
  </div>
);

const LinksColumn: React.FC<FooterColumnProps> = ({ title, links }) => (
  <div>
    <h2 className="mb-1 text-lg font-bold">{title}</h2>
    {links.map((link, index) => (
      <Link 
        key={index} 
        href={link.url} 
        className="flex min-h-11 items-center text-slate-200 hover:text-white hover:underline"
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
    <h2 className="mb-3 text-lg font-bold">{title}</h2>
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
  <div className="border-t border-white/15 py-4" style={{ position: 'relative', zIndex: 2 }}>
    <div className="site-shell grid gap-4 md:grid-cols-[1.3fr_1fr]">
      <div className="min-w-0">
        <Link href="/" className="mb-2 inline-flex min-h-11 items-center gap-2 text-red-300 hover:underline">
          <BrandMark className="size-10 shrink-0 rounded-md" />
          {copyright.companyName}
        </Link>
        <p>&copy; {new Date().getFullYear()} Todos os Direitos Reservados.</p>
        {copyright.cnpj && (
          <p className="text-sm text-slate-300">FELIPE SILVA MOREIRA · Faço por Você - Serviços · CNPJ: {copyright.cnpj}</p>
        )}
      </div>
      <div className="flex flex-wrap items-start gap-x-4 text-sm text-slate-200 md:justify-end">
        <button type="button" onClick={() => window.dispatchEvent(new Event(PREFERENCES_EVENT))} className="min-h-11 text-left underline underline-offset-4 hover:text-white">Preferências de cookies</button>
        {copyright.links.map((link, index) => (
          <Link key={index} href={link.url} className="inline-flex min-h-11 items-center hover:text-white hover:underline">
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
      return "grid grid-cols-2 md:grid-cols-3";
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
      className="bg-secondary text-white"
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
        <div className="site-shell" style={{ position: 'relative', zIndex: 2 }}>
          <div className={`${gridClass} ${columns.length > 1 ? 'gap-6 lg:gap-10' : ''} py-6 md:py-12`}>
            {columns}
          </div>
        </div>
      )}
      <CopyrightSection copyright={footerProps.copyright} />
    </footer>
  );
};

export default Footer;
