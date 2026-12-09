'use client';

import { useEffect, useRef, type ElementType, type ReactNode } from 'react';

type Direction = 'up' | 'left' | 'right';

interface RevealProps {
  children: ReactNode;
  direction?: Direction;
  /** Atraso em segundos (para escalonar itens de uma lista). */
  delay?: number;
  className?: string;
  as?: ElementType;
}

// Animação de entrada ao rolar, sem biblioteca. O conteúdo já nasce visível no HTML:
// só é escondido (no navegador) se estiver abaixo da dobra, então não atrasa o LCP
// e continua legível sem JavaScript ou com "reduzir movimento" ativo.
export default function Reveal({ children, direction = 'up', delay = 0, className = '', as: Tag = 'div' }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    el.dataset.reveal = direction;
    el.style.transitionDelay = `${delay}s`;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.dataset.reveal = 'in';
      observer.disconnect();
    }, { rootMargin: '0px 0px -10% 0px' });
    observer.observe(el);
    return () => observer.disconnect();
  }, [direction, delay]);

  return <Tag ref={ref} className={className}>{children}</Tag>;
}
