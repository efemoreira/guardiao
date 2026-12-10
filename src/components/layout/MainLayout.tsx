'use client';

import React, { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import BackToTopButton from '../shared/BackToTopButton';
import StickyWhatsAppBar, { StickyWhatsAppBarProps } from '../shared/StickyWhatsAppBar';

export interface NavItem {
  id: string;
  label: string;
  type: 'section' | 'page';
  path?: string;
}

interface MainLayoutProps {
  children: ReactNode;
  navItems?: NavItem[];
  navLogo?: {
    text: string;
    path: string;
  };
  navContactInfo?: {
    text: string;
    phone: string;
    icon: string;
  };
  /** Barra fixa de WhatsApp: texto, mensagem e rótulo do evento próprios da página. */
  whatsappBar?: StickyWhatsAppBarProps;
}

const MainLayout: React.FC<MainLayoutProps> = ({ 
  children, 
  navItems,
  navLogo,
  navContactInfo,
  whatsappBar
}) => {
  return (
    <>
      <Navbar 
        items={navItems} 
        logo={navLogo} 
        contactInfo={navContactInfo} 
      />
      <main id="conteudo">
        {children}
      </main>
      <Footer />
      <StickyWhatsAppBar {...whatsappBar} />
      <BackToTopButton />
    </>
  );
};

export default MainLayout;