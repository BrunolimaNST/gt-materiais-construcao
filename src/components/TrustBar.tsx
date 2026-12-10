import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Building2, ClipboardCheck, Truck } from 'lucide-react';
import { COMPANY } from '../data/company';

gsap.registerPlugin(ScrollTrigger);

const TRUST_ITEMS = [
  {
    icon: Building2,
    title: '2 Unidades em São Joaquim',
    description: 'Matriz (Rua Marcos Batista, 714) e Filial (Av. Irineu Bornhausen, 1330).',
    accent: 'text-gt-blue bg-blue-50',
  },
  {
    icon: Truck,
    title: 'Entrega Própria Ágil',
    description: 'Frota preparada para levar material direto na sua obra na cidade e região.',
    accent: 'text-gt-red bg-red-50',
  },
  {
    icon: Award,
    title: `Rede ${COMPANY.networkName}`,
    description: 'Força de rede com marcas líderes e preços competitivos do básico ao acabamento.',
    accent: 'text-gt-blue bg-blue-50',
  },
  {
    icon: ClipboardCheck,
    title: 'Condições para Construtores',
    description: 'Atendimento ágil para empreiteiros, engenheiros e compras em volume (B2B).',
    accent: 'text-gt-red bg-red-50',
  },
];

export function TrustBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.trust-item',
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.08,
            ease: 'power2.out',
            immediateRender: false,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: barRef.current,
              start: 'top 92%',
              once: true,
            },
          }
        );
      });
    },
    { scope: barRef }
  );

  return (
    <div ref={barRef} className="relative z-10 -mt-8 sm:-mt-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl shadow-slate-900/8 border border-slate-200/80 p-5 sm:p-7">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="trust-item flex items-start gap-3.5">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${item.accent}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900 leading-snug mb-1">
                    {item.title}
                  </h2>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
