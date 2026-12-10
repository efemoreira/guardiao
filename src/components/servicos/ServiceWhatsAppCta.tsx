'use client';

import { CONTACT } from '@/lib/catalog';
import { trackWhatsAppClick } from '@/lib/analytics';
import { generateWhatsAppLink } from '@/lib/utils/utils';
import { Icon } from '@/utils/IconUtil';

interface Props {
  text: string;
  message: string;
  location: string;
}

// Mesmo botão verde com ícone das demais páginas (reconhecimento do "botão do WhatsApp").
export default function ServiceWhatsAppCta({ text, message, location }: Props) {
  return (
    <a
      href={generateWhatsAppLink(CONTACT.whatsapp, message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(location)}
      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-green-700 px-5 py-2 font-bold text-white hover:bg-green-800 sm:w-auto"
    >
      <Icon icon="FaWhatsapp" className="shrink-0" />
      {text}
    </a>
  );
}
