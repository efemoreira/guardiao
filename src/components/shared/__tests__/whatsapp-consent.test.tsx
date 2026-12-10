import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import StickyWhatsAppBar from '../StickyWhatsAppBar';
import CookieConsentBanner from '../CookieConsentBanner';
import MainLayout from '../../layout/MainLayout';
import GoogleAnalytics from '../../common/GoogleAnalytics';
import ServiceWhatsAppCta from '../../servicos/ServiceWhatsAppCta';
import { CONSENT_KEY, PREFERENCES_EVENT } from '@/lib/consent';

jest.mock('next/navigation', () => ({ usePathname: () => '/' }));
jest.mock('next/script', () => ({ __esModule: true, default: ({ children, src }: { children?: string; src?: string }) => <script data-src={src}>{children}</script> }));

const NUMBER = '5585988040691';

function interceptNavigation() {
  // Evita abrir o link no jsdom; o handler do React roda antes (delegação no root).
  const stop = (e: Event) => e.preventDefault();
  document.addEventListener('click', stop);
  return () => document.removeEventListener('click', stop);
}

beforeEach(() => {
  window.localStorage.clear();
  window.gtag = jest.fn();
});

describe('Barra fixa de WhatsApp', () => {
  it('usa o número oficial do catálogo e a mensagem pré-preenchida', () => {
    render(<StickyWhatsAppBar label="Pedir recarga pelo WhatsApp" message="Olá! Quero recarga." location="seo_recarga_sticky" />);
    const link = screen.getByRole('link', { name: /Pedir recarga pelo WhatsApp/ });
    expect(link).toHaveAttribute('href', `https://wa.me/${NUMBER}?text=${encodeURIComponent('Olá! Quero recarga.')}`);
    expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'));
  });

  it('dispara whatsapp_click com o rótulo de posição ao clicar', () => {
    const restore = interceptNavigation();
    render(<StickyWhatsAppBar location="home_sticky" />);
    fireEvent.click(screen.getByRole('link'));
    expect(window.gtag).toHaveBeenCalledWith('event', 'whatsapp_click', expect.objectContaining({ location: 'home_sticky', event_label: 'home_sticky' }));
    restore();
  });

  it('reserva espaço no fim da página para não cobrir o conteúdo', () => {
    const { container } = render(<StickyWhatsAppBar />);
    const spacer = container.querySelector('[aria-hidden="true"]');
    expect(spacer?.className).toContain('h-[calc(4rem+env(safe-area-inset-bottom))]');
  });

  it('aparece em todas as páginas que usam MainLayout, com mensagem própria', () => {
    render(<MainLayout whatsappBar={{ label: 'Agendar inspeção pelo WhatsApp', message: 'Oi! Inspeção.', location: 'seo_inspecao_sticky' }}><p>conteúdo</p></MainLayout>);
    const bar = document.querySelector('[data-wa-bar] a') as HTMLAnchorElement;
    expect(bar.textContent).toContain('Agendar inspeção pelo WhatsApp');
    expect(bar.href).toContain(encodeURIComponent('Oi! Inspeção.'));
  });

  it('tem texto padrão quando a página não define um (ex.: páginas legais)', () => {
    render(<MainLayout><p>x</p></MainLayout>);
    expect(document.querySelector('[data-wa-bar]')).toHaveTextContent('Pedir orçamento pelo WhatsApp');
  });

  it('variante discreta mantém o evento e o link', () => {
    const restore = interceptNavigation();
    render(<StickyWhatsAppBar variant="quiet" label="Prefere falar direto?" location="quote_sticky" />);
    const link = screen.getByRole('link');
    expect(link.className).toContain('border-green-700');
    fireEvent.click(link);
    expect(window.gtag).toHaveBeenCalledWith('event', 'whatsapp_click', expect.objectContaining({ location: 'quote_sticky' }));
    restore();
  });
});

describe('CTA de serviço', () => {
  it('é verde com ícone e dispara whatsapp_click', () => {
    const restore = interceptNavigation();
    render(<ServiceWhatsAppCta text="Pedir recarga pelo WhatsApp" message="Oi" location="seo_recarga_hero" />);
    const link = screen.getByRole('link', { name: /Pedir recarga pelo WhatsApp/ });
    expect(link.className).toContain('bg-green-700');
    expect(link.querySelector('svg')).not.toBeNull();
    fireEvent.click(link);
    expect(window.gtag).toHaveBeenCalledWith('event', 'whatsapp_click', expect.objectContaining({ location: 'seo_recarga_hero' }));
    restore();
  });
});

// A escolha fica em memória no módulo entre testes; o evento de preferências reabre o aviso (o mesmo do rodapé).
function renderBanner() {
  render(<CookieConsentBanner />);
  act(() => { window.dispatchEvent(new Event(PREFERENCES_EVENT)); });
}

describe('Aviso de cookies', () => {
  it('mantém as duas escolhas, o link "Saiba mais" e fica acima da barra no celular', () => {
    renderBanner();
    const section = screen.getByLabelText('Preferências de cookies');
    expect(section.className).toContain('bottom-[calc(4rem+env(safe-area-inset-bottom))]');
    expect(screen.getByRole('button', { name: 'Continuar sem cookies' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Permitir cookies' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Saiba mais' })).toHaveAttribute('href', '/cookies');
  });

  it('"Continuar sem cookies" grava a recusa e fecha o aviso', () => {
    renderBanner();
    fireEvent.click(screen.getByRole('button', { name: 'Continuar sem cookies' }));
    expect(window.localStorage.getItem(CONSENT_KEY)).toBe('rejected');
    expect(screen.queryByLabelText('Preferências de cookies')).toBeNull();
  });

  it('"Permitir cookies" grava a permissão', () => {
    renderBanner();
    fireEvent.click(screen.getByRole('button', { name: 'Permitir cookies' }));
    expect(window.localStorage.getItem(CONSENT_KEY)).toBe('accepted');
  });
});

describe('Consent Mode', () => {
  it('o consentimento padrão continua negado antes de qualquer escolha', () => {
    const { container } = render(<GoogleAnalytics />);
    const inline = container.querySelector('script:not([data-src])')!.textContent!;
    expect(inline).toContain(`gtag('consent', 'default', {"analytics_storage":"denied","ad_storage":"denied","ad_user_data":"denied","ad_personalization":"denied"})`);
    // Executa o script real: sem escolha salva, só o "default" negado entra no dataLayer.
    window.dataLayer = [];
    new Function(inline)();
    const calls = (window.dataLayer as IArguments[]).map(args => Array.from(args));
    expect(calls.filter(c => c[0] === 'consent')).toEqual([[ 'consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' } ]]);
  });
});
