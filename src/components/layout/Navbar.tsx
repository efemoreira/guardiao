import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import BrandMark from '../shared/BrandMark';
import { FaBars, FaTimes } from 'react-icons/fa';
import { Icon } from '@/utils/IconUtil';
import { navbarStrings } from '@/lib/defaultStrings/navbarStrings';
import { generateWhatsAppLink } from '@/lib/utils/utils';
import { trackWhatsAppClick } from '@/lib/analytics';

interface NavbarProps {
  items?: typeof navbarStrings.items;
  logo?: typeof navbarStrings.logo;
  contactInfo?: typeof navbarStrings.contactInfo;
}

export default function Navbar({
  items = navbarStrings.items,
  logo = navbarStrings.logo,
  contactInfo = navbarStrings.contactInfo,
}: NavbarProps) {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-t-4 border-primary bg-white shadow-navbar">
      <nav aria-label="Navegação principal" className="relative mx-auto flex min-h-16 max-w-6xl items-center gap-3 px-4 sm:px-6">
        <Link href={logo.path} onClick={() => setIsMenuOpen(false)} className="flex shrink-0 items-center gap-2 text-secondary">
          <BrandMark className="size-10 shrink-0 rounded-md" />
          <span>
            <span className="block text-xl font-bold leading-none">{logo.text}</span>
            {logo.subtext && <span className="block text-sm font-medium">{logo.subtext}</span>}
          </span>
        </Link>
        <div id="menu-principal" className={`${isMenuOpen ? 'flex' : 'hidden'} absolute inset-x-0 top-full max-h-[70dvh] flex-col overflow-auto border-t border-slate-200 bg-white p-2 shadow-navbar lg:static lg:flex lg:flex-1 lg:flex-row lg:justify-center lg:gap-1 lg:border-0 lg:p-0 lg:shadow-none`}>
          {items.map(item => (
            <Link
              key={item.id}
              href={item.type === 'section' ? `${pathname === '/' ? '' : '/'}#${item.id}` : item.path || '/'}
              aria-current={item.type === 'page' && pathname === item.path ? 'page' : undefined}
              onClick={() => setIsMenuOpen(false)}
              className="flex min-h-11 items-center rounded-lg px-4 font-semibold text-secondary hover:bg-slate-100 hover:text-red-800"
            >
              {item.label}
            </Link>
          ))}
        </div>
        <a
          href={generateWhatsAppLink(contactInfo.phone, 'Oi! Vim pelo site da Guardião e preciso de ajuda com extintores.')}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick('navbar_whatsapp')}
          aria-label="Falar no WhatsApp"
          className="ml-auto inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-green-700 px-3 font-semibold text-white hover:bg-green-800 lg:ml-0"
        >
          <Icon icon="FaWhatsapp" className="text-xl" aria-hidden="true" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={() => setIsMenuOpen(open => !open)}
          aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={isMenuOpen}
          aria-controls="menu-principal"
          className="grid size-11 shrink-0 place-items-center rounded-lg border border-slate-200 text-secondary hover:bg-slate-100 lg:hidden"
        >
          {isMenuOpen ? <FaTimes className="text-xl" aria-hidden="true" /> : <FaBars className="text-xl" aria-hidden="true" />}
        </button>
      </nav>
    </header>
  );
}
