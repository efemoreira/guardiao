'use client';

import React, { ReactNode } from 'react';
import Link from 'next/link';
import { Icon } from '../../utils/IconUtil';
import { CONTACT } from '@/lib/catalog';
import Footer from '../layout/Footer';
import BrandMark from '../shared/BrandMark';
import WhatsAppFloatingButton from '../shared/WhatsAppFloatingButton';
import StickyWhatsAppBar from '../shared/StickyWhatsAppBar';
import { trackWhatsAppClick } from '../../lib/analytics';
import { generateWhatsAppLink } from '../../lib/utils/utils';

interface AnuncioLayoutProps {
  children: ReactNode;
  campaign?: boolean;
}

const AnuncioLayout: React.FC<AnuncioLayoutProps> = ({ children, campaign = false }) => {
  const message = campaign
    ? 'Oi! Vi o anúncio da Guardião Extintores e quero falar com vocês.'
    : 'Oi! Vim pelo site da Guardião e quero falar sobre um orçamento.';
  return (
    <>
      <header className="border-b border-white/10 bg-secondary py-3">
        <div className="site-shell flex items-center justify-between gap-3">
          <Link href="/" className="flex min-h-11 items-center gap-3 text-lg font-bold text-white sm:text-xl">
            <BrandMark className="size-11 shrink-0 rounded-md" />
            <span>Guardião <span className="text-red-300">Extintores</span></span>
          </Link>
          <Link
            href={generateWhatsAppLink(CONTACT.whatsapp, message)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick(campaign ? 'anuncio_header' : 'quote_header')}
            aria-label="Conversar com a equipe no WhatsApp"
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-green-700 px-3 font-semibold text-white hover:bg-green-800"
          >
            <Icon icon="FaWhatsapp" />
            <span className="hidden sm:inline">Falar no WhatsApp</span>
          </Link>
        </div>
      </header>
      <main id="conteudo">{children}</main>
      <Footer />
      {campaign && <WhatsAppFloatingButton desktopOnly />}
      {campaign ? (
        <StickyWhatsAppBar label="Agendar inspeção pelo WhatsApp" message="Oi! Quero agendar a inspeção gratuita dos meus extintores." location="sticky_mobile" />
      ) : (
        <StickyWhatsAppBar label="Prefere falar direto? Abrir o WhatsApp" variant="quiet" message="Oi! Vim pelo site da Guardião e quero ajuda para fazer um orçamento de extintores." location="quote_sticky" />
      )}
    </>
  );
};

export default AnuncioLayout;
