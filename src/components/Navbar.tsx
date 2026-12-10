import { useEffect, useState } from 'react';
import { Clock, MapPin, Menu, Phone, X } from 'lucide-react';
import { COMPANY, buildWhatsAppLink } from '../data/company';
import { WhatsAppIcon } from './WhatsAppIcon';

const NAV_LINKS = [
  { href: '#inicio', label: 'Início' },
  { href: '#produtos', label: 'Produtos' },
  { href: '#marcas', label: 'Marcas' },
  { href: '#diferenciais', label: 'Diferenciais' },
  { href: '#orcamento', label: 'Orçamento' },
  { href: '#unidades', label: 'Unidades' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const directWaLink = buildWhatsAppLink(
    'Olá! Vim pelo site da GT Materiais de Construção e gostaria de solicitar um orçamento.'
  );

  return (
    <>
      {/* Topbar institucional */}
      <div className="bg-gt-navy text-slate-300 text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4 sm:gap-6">
            <a
              href={COMPANY.units[0].mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-gt-red shrink-0" />
              <span className="hidden sm:inline">
                Rua Marcos Batista, 714 - Centro · São Joaquim - SC
              </span>
              <span className="sm:hidden">São Joaquim - SC (2 Lojas)</span>
            </a>
            <span className="hidden md:inline-flex items-center gap-1.5 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <span>{COMPANY.hours.schedule}</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={COMPANY.phoneHref}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <span>{COMPANY.phoneDisplay}</span>
            </a>
            <a
              href={directWaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-whatsapp transition-colors"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-whatsapp shrink-0" />
              <span>{COMPANY.whatsappDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Backdrop do menu mobile */}
      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 bg-slate-950/50 backdrop-blur-[2px] z-40 lg:hidden"
        />
      )}

      {/* Header Sticky */}
      <header
        className={`sticky top-0 z-50 transition-all duration-200 border-b ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md border-slate-200/80 py-2'
            : 'bg-white border-slate-200/60 py-3'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <a
            href="#inicio"
            aria-label="GT Materiais de Construção - Página inicial"
            className="flex items-center gap-3 shrink-0"
          >
            <img
              src="/assets/logo/logo.gt.png"
              alt="Logo GT Materiais de Construção"
              className={`w-auto transition-all duration-200 ${
                scrolled ? 'h-11 sm:h-12' : 'h-12 sm:h-14'
              }`}
            />
            <span className="hidden xl:inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-blue-50 text-gt-blue border border-blue-200">
              Rede {COMPANY.networkName}
            </span>
          </a>

          {/* Navegação Desktop */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Navegação principal">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-slate-700 hover:text-gt-red transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-gt-red after:transition-all hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTAs Desktop */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="#orcamento"
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-semibold text-gt-blue border border-blue-200 bg-blue-50/70 hover:bg-blue-100 transition-colors"
            >
              Montar Lista
            </a>
            <a
              href={directWaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-gt-red hover:bg-gt-red-hover shadow-sm hover:shadow transition-all"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Orçamento WhatsApp</span>
            </a>
          </div>

          {/* Botão Menu Mobile */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-lg text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Drawer Mobile */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white shadow-xl max-h-[calc(100vh-80px)] overflow-y-auto">
            <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1" aria-label="Menu mobile">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-base font-semibold text-slate-800 hover:bg-slate-50 hover:text-gt-red transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-3 mt-2 border-t border-slate-100 flex flex-col gap-2.5">
                <a
                  href="#orcamento"
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center py-3 rounded-lg text-sm font-semibold text-gt-blue bg-blue-50 border border-blue-200"
                >
                  Montar Lista de Materiais
                </a>
                <a
                  href={directWaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-semibold text-white bg-whatsapp hover:bg-whatsapp-hover"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Chamar no WhatsApp {COMPANY.whatsappDisplay}</span>
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
