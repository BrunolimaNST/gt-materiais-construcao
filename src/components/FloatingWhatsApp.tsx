import { useEffect, useState } from 'react';
import { buildWhatsAppLink } from '../data/company';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingWhatsApp() {
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolledPastHero(window.scrollY > 360);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const footer = document.getElementById('site-footer');
    if (!footer) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setFooterVisible(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.05 }
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const isVisible = scrolledPastHero && !footerVisible;

  return (
    <a
      href={buildWhatsAppLink(
        'Olá! Estou no site da GT Materiais de Construção e preciso de um orçamento.'
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a GT Materiais de Construção no WhatsApp"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      className={`fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-whatsapp hover:bg-whatsapp-hover text-white font-bold text-sm shadow-xl shadow-emerald-950/25 transition-all duration-300 ${
        isVisible
          ? 'opacity-100 translate-y-0 pointer-events-auto hover:scale-105'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <WhatsAppIcon className="w-5 h-5" />
      <span className="hidden sm:inline">Orçamento WhatsApp</span>
    </a>
  );
}
