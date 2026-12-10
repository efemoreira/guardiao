import React, { useState, useEffect } from 'react';
import { Icon } from '../../utils/IconUtil';

const BackToTopButton: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => setIsVisible(window.scrollY > 300);
    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Voltar ao topo"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      className={`hidden md:flex fixed bottom-6 right-6 z-[70] h-12 w-12 items-center justify-center bg-primary text-white shadow-md transition-all duration-300 hover:bg-opacity-90 ${isVisible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-5 opacity-0'}`}
    >
      <Icon icon="FaArrowUp" />
    </button>
  );
};

export default BackToTopButton;
