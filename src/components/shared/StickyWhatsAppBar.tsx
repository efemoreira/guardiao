'use client';

import { CONTACT } from '@/lib/catalog';
import { Icon } from '@/utils/IconUtil';
import { trackWhatsAppClick } from '@/lib/analytics';
import { generateWhatsAppLink } from '@/lib/utils/utils';

export interface StickyWhatsAppBarProps {
  /** Texto do botão. */
  label?: string;
  /** Mensagem pré-preenchida da conversa. */
  message?: string;
  /** Rótulo de posição enviado no evento whatsapp_click. */
  location?: string;
  /** `quiet`: botão discreto (contorno), para páginas em que outro botão é o pedido principal. */
  variant?: 'primary' | 'quiet';
}

export const DEFAULT_STICKY_MESSAGE = 'Olá! Vim pelo site da Guardião e gostaria de pedir um orçamento de extintores.';

/**
 * Barra fixa no rodapé (só no celular) com o CTA de WhatsApp sempre à mão.
 * Altura total: 4rem + área segura; o aviso de cookies usa o mesmo valor para ficar logo acima dela.
 */
export default function StickyWhatsAppBar({
  label = 'Pedir orçamento pelo WhatsApp',
  message = DEFAULT_STICKY_MESSAGE,
  location = 'sticky_mobile',
  variant = 'primary',
}: StickyWhatsAppBarProps) {
  return (
    <>
      {/* Espaço no fim da página para a barra não cobrir o rodapé */}
      <div className="h-[calc(4rem+env(safe-area-inset-bottom))] md:hidden" aria-hidden="true" />
      <div data-wa-bar className="fixed inset-x-0 bottom-0 z-[80] flex bg-white px-3 pb-[calc(0.5rem+env(safe-area-inset-bottom))] pt-2 shadow-[0_-2px_12px_rgba(0,0,0,0.1)] md:hidden">
        <a
          href={generateWhatsAppLink(CONTACT.whatsapp, message)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick(location)}
          className={`inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-lg px-3 text-center font-bold ${variant === 'quiet' ? 'border-2 border-green-700 bg-white text-green-800 hover:bg-green-50' : 'bg-green-700 text-white hover:bg-green-800'}`}
        >
          <Icon icon="FaWhatsapp" className="shrink-0 text-xl" />
          {label}
        </a>
      </div>
    </>
  );
}
