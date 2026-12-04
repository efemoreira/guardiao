import React from 'react';
import Link from 'next/link';
import { CONTACT } from '@/lib/catalog';
import { Icon } from '../../utils/IconUtil';
import { trackWhatsAppClick } from '../../lib/analytics';
import { generateWhatsAppLink } from '../../lib/utils/utils';

const WHATSAPP_MESSAGE = 'Oi! Quero agendar a inspeção gratuita dos meus extintores.';

/**
 * Barra fixa no rodapé, só no mobile, com o CTA principal sempre visível.
 * Alvo de toque muito maior que o botão flutuante — reduz o atrito para clicar no WhatsApp.
 */
const MobileStickyCta: React.FC = () => {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-[80] bg-white border-t border-gray-200 shadow-[0_-2px_12px_rgba(0,0,0,0.1)] flex px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <Link
        href={generateWhatsAppLink(CONTACT.whatsapp, WHATSAPP_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick('sticky_mobile')}
        className="flex-1 inline-flex items-center justify-center gap-2 bg-green-700 text-white px-3 py-3 text-center font-bold rounded-lg hover:bg-green-800 transition duration-300"
      >
        <Icon icon="FaWhatsapp" className="text-xl" />
        Agendar inspeção pelo WhatsApp
      </Link>
    </div>
  );
};

export default MobileStickyCta;
