import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Clock,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Sparkles,
} from 'lucide-react';
import { COMPANY, buildWhatsAppLink, getStoreOpenStatus } from '../data/company';
import { WhatsAppIcon } from './WhatsAppIcon';

gsap.registerPlugin(ScrollTrigger);

export function LocationsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeMapUnitId, setActiveMapUnitId] = useState<string>(COMPANY.units[0].id);
  const [storeStatus, setStoreStatus] = useState(() => getStoreOpenStatus());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStoreStatus(getStoreOpenStatus());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.unit-card',
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.12,
            ease: 'power2.out',
            immediateRender: false,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.units-grid',
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  const activeUnit =
    COMPANY.units.find((unit) => unit.id === activeMapUnitId) ?? COMPANY.units[0];

  const statusToneClasses =
    storeStatus.tone === 'open'
      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
      : storeStatus.tone === 'lunch'
        ? 'bg-amber-50 text-amber-800 border-amber-200'
        : 'bg-slate-100 text-slate-700 border-slate-200';

  const statusDotClasses =
    storeStatus.tone === 'open'
      ? 'bg-emerald-500 animate-pulse'
      : storeStatus.tone === 'lunch'
        ? 'bg-amber-500'
        : 'bg-slate-400';

  return (
    <section
      id="unidades"
      ref={sectionRef}
      className="scroll-mt-24 py-16 sm:py-24 bg-white border-t border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho da seção */}
        <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-50 text-gt-blue border border-blue-200 mb-3">
            <MapPin className="w-3.5 h-3.5" />
            Nossas Unidades & Horários
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            2 Lojas em São Joaquim - SC
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Atendimento presencial na Matriz (Centro) e na Filial (Av. Irineu Bornhausen), com retirada rápida e entrega na sua obra.
          </p>
        </div>

        {/* Faixa de Horário Oficial + Status em Tempo Real */}
        <div className="mb-8 rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gt-blue text-white flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Horário de Funcionamento ({COMPANY.hours.daysLabel})
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-0.5 text-sm sm:text-base font-bold text-slate-900">
                <span>
                  Manhã: <span className="text-gt-blue">{COMPANY.hours.morning}</span>
                </span>
                <span className="hidden sm:inline text-slate-300">|</span>
                <span>
                  Tarde: <span className="text-gt-blue">{COMPANY.hours.afternoon}</span>
                </span>
              </div>
            </div>
          </div>

          <div
            className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-xl border text-xs sm:text-sm font-semibold self-start lg:self-auto ${statusToneClasses}`}
          >
            <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${statusDotClasses}`} />
            <div>
              <span className="font-bold">{storeStatus.label}</span>
              <span className="mx-1.5 opacity-60">·</span>
              <span className="font-medium opacity-90">{storeStatus.detail}</span>
            </div>
          </div>
        </div>

        {/* Cards das 2 Unidades */}
        <div className="units-grid grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-12">
          {COMPANY.units.map((unit) => (
            <article
              key={unit.id}
              className={`unit-card rounded-2xl p-6 sm:p-8 border flex flex-col justify-between transition-all duration-300 ${
                unit.isPrimary
                  ? 'bg-slate-50/90 border-gt-red/25 shadow-md hover:shadow-lg'
                  : 'bg-white border-gt-blue/25 shadow-md hover:shadow-lg'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                      unit.isPrimary
                        ? 'bg-gt-red text-white'
                        : 'bg-gt-blue text-white'
                    }`}
                  >
                    {unit.badge}
                  </span>

                  <a
                    href={unit.phoneHref}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-800 hover:text-gt-blue transition-colors"
                  >
                    <Phone className="w-4 h-4 text-gt-red" />
                    <span>{unit.phoneDisplay}</span>
                  </a>
                </div>

                {unit.highlight && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-50 border border-blue-200 text-xs font-semibold text-gt-blue mb-3">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    <span>{unit.highlight}</span>
                  </div>
                )}

                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-2">
                  {unit.name}
                </h3>

                <div className="flex items-start gap-2 text-slate-700 mb-1">
                  <MapPin className="w-4 h-4 text-gt-red shrink-0 mt-1" />
                  <div>
                    <p className="text-base font-bold text-slate-900">{unit.address}</p>
                    <p className="text-sm text-slate-500">{unit.cityState}</p>
                  </div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed mt-4 mb-5">
                  {unit.description}
                </p>

                {/* Bloco de Horário do Card */}
                <div className="rounded-xl bg-white border border-slate-200/90 p-3.5 mb-6 grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Manhã
                    </p>
                    <p className="text-sm font-bold text-slate-900">{COMPANY.hours.morning}</p>
                  </div>
                  <div className="border-l border-slate-200 pl-3">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Tarde
                    </p>
                    <p className="text-sm font-bold text-slate-900">{COMPANY.hours.afternoon}</p>
                  </div>
                </div>
              </div>

              {/* Ações do Card */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={unit.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold text-white bg-gt-blue hover:bg-gt-blue-bright transition-colors shadow-sm"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Traçar Rota no Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <a
                  href={buildWhatsAppLink(
                    `Olá! Gostaria de atendimento com a unidade ${unit.name} (${unit.address}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold text-white bg-whatsapp hover:bg-whatsapp-hover transition-colors shadow-sm"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Mapa Interativo Integrado com Seletor de Unidades */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-6 shadow-sm mb-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                Mapa Interativo — São Joaquim / SC
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Alterne abaixo para visualizar a localização exata da Matriz ou da Filial.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Selecionar unidade no mapa"
              className="flex flex-col sm:flex-row gap-2"
            >
              {COMPANY.units.map((unit) => {
                const isActive = unit.id === activeUnit.id;
                return (
                  <button
                    key={unit.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveMapUnitId(unit.id)}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                      isActive
                        ? 'bg-gt-red text-white border-gt-red shadow-sm'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-gt-blue hover:text-gt-blue'
                    }`}
                  >
                    Ver {unit.shortName}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl overflow-hidden border border-slate-200 bg-white shadow-inner">
            <iframe
              key={activeUnit.id}
              title={`Mapa de localização - ${activeUnit.name}`}
              src={activeUnit.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-[320px] sm:h-[400px] border-0"
              allowFullScreen
            />
          </div>
        </div>

        {/* Faixa de Canais Diretos */}
        <div className="rounded-2xl bg-gt-navy text-white p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5 text-blue-300" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Horário de Atendimento
              </p>
              <p className="text-sm sm:text-base font-bold text-white mt-0.5">
                {COMPANY.hours.schedule}
              </p>
              <p className="text-xs text-slate-300 mt-1">{COMPANY.hours.note}</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Telefones & WhatsApp
              </p>
              <div className="mt-1 space-y-1 text-sm">
                <a
                  href={buildWhatsAppLink('Olá! Gostaria de falar com a GT Materiais de Construção.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block font-bold text-whatsapp hover:underline"
                >
                  WhatsApp: {COMPANY.whatsappDisplay}
                </a>
                <a
                  href={COMPANY.units[0].phoneHref}
                  className="block font-semibold text-slate-200 hover:text-white"
                >
                  Matriz: {COMPANY.units[0].phoneDisplay}
                </a>
                <a
                  href={COMPANY.units[1].phoneHref}
                  className="block font-semibold text-slate-200 hover:text-white"
                >
                  Filial: {COMPANY.units[1].phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5 text-blue-300" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                E-mail & Instagram
              </p>
              <div className="mt-1 space-y-1">
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="block text-sm font-semibold text-slate-200 hover:text-white break-all"
                >
                  {COMPANY.email}
                </a>
                <a
                  href={COMPANY.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-300 hover:text-white"
                >
                  <Instagram className="w-4 h-4" />
                  <span>{COMPANY.instagramHandle}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
