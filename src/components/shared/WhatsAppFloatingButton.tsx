import React from 'react';
import { Icon } from '../../utils/IconUtil';
import { generateWhatsAppLink } from '../../lib/utils/utils';
import { trackWhatsAppClick } from '../../lib/analytics';

interface WhatsAppFloatingButtonProps {
  phoneNumber?: string;
  message?: string;
  /** Esconde no mobile (usado quando há uma barra sticky de CTA cobrindo o rodapé). */
  desktopOnly?: boolean;
}

const WhatsAppFloatingButton: React.FC<WhatsAppFloatingButtonProps> = ({
  phoneNumber = '(85) 98804-0691',
  message = 'Olá! Gostaria de saber mais sobre os serviços da Guardião Extintores.',
  desktopOnly = false,
}) => {
  return (
    <a
      href={generateWhatsAppLink(phoneNumber, message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick('floating_button')}
      aria-label="Conversar no WhatsApp"
      className={`${desktopOnly ? 'hidden md:flex' : 'flex'} float-in fixed bottom-24 right-6 z-[70] bg-green-700 text-white h-12 w-12 rounded-full items-center justify-center shadow-lg hover:bg-green-800 transition-all duration-300`}
    >
      <Icon icon="FaWhatsapp" className="text-2xl" />
    </a>
  );
};

export default WhatsAppFloatingButton;
