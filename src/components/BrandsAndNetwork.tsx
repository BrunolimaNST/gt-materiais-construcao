import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BadgeCheck } from 'lucide-react';
import { NETWORK_LOGO_SRC, PARTNER_BRANDS } from '../data/catalog';
import { COMPANY } from '../data/company';

gsap.registerPlugin(ScrollTrigger);

export function BrandsAndNetwork() {
  const sectionRef = useRef<HTMLElement>(null);
  const [failedLogos, setFailedLogos] = useState<Record<string, boolean>>({});
  const [networkLogoFailed, setNetworkLogoFailed] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.brand-pill',
          { scale: 0.95, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            stagger: 0.04,
            ease: 'power2.out',
            immediateRender: false,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.brands-grid',
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="marcas"
      ref={sectionRef}
      className="scroll-mt-24 py-16 sm:py-20 bg-white border-y border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Banner Rede Feirão Construir+ */}
        <div className="rounded-2xl bg-gradient-to-r from-blue-50 via-white to-red-50 border border-slate-200 p-6 sm:p-8 mb-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gt-blue text-white text-xs font-bold uppercase tracking-wider mb-3">
              <BadgeCheck className="w-4 h-4" />
              <span>Rede {COMPANY.networkName}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">
              Força de rede e marcas líderes para sua construção
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Como loja associada ao <strong className="text-gt-blue">{COMPANY.networkName}</strong>, a GT garante maior poder de compra, estoque abastecido e procedência certificada das principais indústrias do país.
            </p>
          </div>
          <div className="shrink-0 flex items-center gap-3 px-5 py-4 rounded-xl bg-white border border-blue-200 shadow-sm">
            {!networkLogoFailed ? (
              <img
                src={NETWORK_LOGO_SRC}
                alt={`Logo Rede ${COMPANY.networkName}`}
                className="h-10 w-auto object-contain"
                onError={() => setNetworkLogoFailed(true)}
              />
            ) : (
              <>
                <div className="w-3 h-10 rounded-full bg-gradient-to-b from-gt-red to-gt-blue" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Loja Associada
                  </p>
                  <p className="text-lg font-extrabold text-gt-blue">{COMPANY.networkName}</p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Grid de Marcas Parceiras */}
        <div className="text-center mb-8">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900">
            Marcas Parceiras em Estoque
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            Qualidade comprovada em cada etapa da obra
          </p>
        </div>

        <div className="brands-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5 sm:gap-4">
          {PARTNER_BRANDS.map((brand) => {
            const hasLogo = !failedLogos[brand.name];
            return (
              <div
                key={brand.name}
                className="brand-pill group rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-gt-blue/50 hover:shadow-md px-4 py-4 text-center transition-all duration-200 flex flex-col items-center justify-center min-h-[82px]"
              >
                {hasLogo ? (
                  <img
                    src={brand.logoSrc}
                    alt={`Logo ${brand.name}`}
                    loading="lazy"
                    className="h-8 w-auto max-w-[120px] object-contain mb-1.5 grayscale-[20%] group-hover:grayscale-0 transition-all"
                    onError={() =>
                      setFailedLogos((prev) => ({ ...prev, [brand.name]: true }))
                    }
                  />
                ) : (
                  <p className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900 group-hover:text-gt-blue transition-colors">
                    {brand.name}
                  </p>
                )}
                <p className="text-[11px] font-medium text-slate-500 mt-0.5">
                  {brand.specialty}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
