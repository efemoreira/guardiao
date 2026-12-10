'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnalyticsConsent, PREFERENCES_EVENT, readConsent, saveConsent } from '@/lib/consent';
export default function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    setVisible(readConsent() === null);
    const open = () => setVisible(true);
    window.addEventListener(PREFERENCES_EVENT, open);
    return () => window.removeEventListener(PREFERENCES_EVENT, open);
  }, []);
  function choose(value: AnalyticsConsent) { saveConsent(value); setVisible(false); }
  if (!visible) return null;
  // No celular o aviso é compacto e fica logo acima da barra fixa de WhatsApp (4rem + área segura), sem cobri-la.
  return <section aria-label="Preferências de cookies" className="fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-[100] border-t border-slate-300 bg-white px-3 py-2 text-secondary shadow-lg md:bottom-0 md:px-4 md:py-4">
    <div className="mx-auto flex max-w-6xl flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-4">
      <div className="max-w-xl">
        <p className="hidden font-bold md:block">Você escolhe como medir sua visita</p>
        <p className="text-sm leading-[1.3] text-slate-600 md:mt-1">
          <span className="md:hidden">Com sua permissão, usamos cookies do Google para medir páginas, cliques e anúncios. Sem permissão, só enviamos sinais sem cookies. Você pode mudar depois.</span>
          <span className="hidden md:inline">Com sua permissão, usamos cookies do Google para medir páginas, cliques e o resultado dos anúncios. Sem permissão, enviamos apenas sinais sem cookies. Você pode mudar sua escolha depois.</span>
        </p>
      </div>
      <div className="flex shrink-0 items-stretch gap-2 md:gap-3">
        <button type="button" onClick={() => choose('rejected')} className="min-h-11 flex-1 rounded-lg border border-slate-400 px-2 text-sm font-semibold leading-tight md:flex-none md:px-4 md:py-3 md:text-base">Continuar sem cookies</button>
        <button type="button" onClick={() => choose('accepted')} className="min-h-11 flex-1 rounded-lg bg-secondary px-2 text-sm font-semibold leading-tight text-white md:flex-none md:px-4 md:py-3 md:text-base">Permitir cookies</button>
        <Link href="/cookies" className="inline-flex min-h-11 shrink-0 items-center px-1 text-sm font-semibold underline underline-offset-2 md:px-2 md:text-base">Saiba mais</Link>
      </div>
    </div>
  </section>;
}
