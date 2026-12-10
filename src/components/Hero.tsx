import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { COMPANY, buildWhatsAppLink } from '../data/company';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.hero-stagger',
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.09,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      });
    },
    { scope: heroRef }
  );

  const directWaLink = buildWhatsAppLink(
    'Olá! Gostaria de fazer um orçamento rápido para minha obra em São Joaquim.'
  );

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="scroll-mt-24 relative isolate overflow-hidden bg-gt-navy text-white min-h-[560px] lg:min-h-[640px] flex items-center py-16 sm:py-20 lg:py-24"
    >
      <img
        src="/assets/images/fachada.gt.jpg"
        alt="Fachada da GT Materiais de Construção em São Joaquim - SC"
        className="absolute inset-0 -z-20 w-full h-full object-cover object-center"
        loading="eager"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-gt-navy/95 via-gt-navy/80 to-gt-blue/40"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <div className="hero-stagger inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs sm:text-sm font-semibold text-white mb-6">
            <ShieldCheck className="w-4 h-4 text-blue-300 shrink-0" />
            <span>
              Associada <strong className="text-white">{COMPANY.networkName}</strong> · 2 Unidades em São Joaquim
            </span>
          </div>

          <h1 className="hero-stagger text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.08] text-white mb-5">
            Do alicerce ao acabamento, <span className="text-red-400">agilidade</span> para sua obra não parar.
          </h1>

          <p className="hero-stagger text-base sm:text-lg text-slate-200 leading-relaxed mb-8 max-w-xl">
            Atendimento especializado em <strong className="text-white font-semibold">São Joaquim e região</strong>, estoque completo de marcas líderes e condições diferenciadas para reformas, construções e empreiteiros.
          </p>

          <div className="hero-stagger flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-8">
            <a
              href="#orcamento"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-base font-bold text-white bg-gt-red hover:bg-gt-red-hover shadow-lg shadow-red-950/30 transition-all hover:-translate-y-0.5"
            >
              <span>Montar Lista de Orçamento</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href={directWaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-base font-bold text-white bg-whatsapp hover:bg-whatsapp-hover shadow-lg transition-all hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>Cotar no WhatsApp</span>
            </a>
          </div>

          <div className="hero-stagger flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-200">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              Entrega própria na obra
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              Atendimento B2B e construtores
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              Orçamento rápido sem compromisso
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
