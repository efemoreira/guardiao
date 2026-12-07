'use client';

import { CONTACT } from '@/lib/catalog';
import { trackWhatsAppClick } from '@/lib/analytics';
import { generateWhatsAppLink } from '@/lib/utils/utils';

interface Props {
  text: string;
  message: string;
  location: string;
  variant?: 'primary' | 'light';
}

export default function ServiceWhatsAppCta({ text, message, location, variant = 'primary' }: Props) {
  const style = variant === 'primary'
    ? 'bg-primary text-white hover:bg-red-800'
    : 'bg-white text-secondary hover:bg-slate-100';
  return (
    <a
      href={generateWhatsAppLink(CONTACT.whatsapp, message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(location)}
      className={`inline-flex min-h-11 items-center rounded-lg px-5 py-3 font-bold ${style}`}
    >
      {text}
    </a>
  );
}
