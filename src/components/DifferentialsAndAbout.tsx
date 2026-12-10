import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Building2, Handshake, MessageSquareMore, Truck } from 'lucide-react';
import { buildWhatsAppLink } from '../data/company';
import { WhatsAppIcon } from './WhatsAppIcon';

gsap.registerPlugin(ScrollTrigger);

const DIFFERENTIALS = [
  {
    icon: Building2,
    title: '2 Lojas em São Joaquim',
    description:
      'Presença estratégica na cidade para facilitar a compra, a reposição de última hora e a retirada rápida no balcão.',
  },
  {
    icon: Truck,
    title: 'Entrega Própria na Obra',
    description:
      'Logística ágil para entregar do cimento ao acabamento diretamente no seu canteiro de obras em São Joaquim e região.',
  },
  {
    icon: Handshake,
    title: 'Condições para Construtores',
    description:
      'Atendimento dedicado para empreiteiros, engenheiros e obras completas com negociação justa e parcelamento facilitado.',
  },
  {
    icon: MessageSquareMore,
    title: 'Atendimento Especializado',
    description:
      'Equipe experiente para orientar na escolha certa de marcas, rendimento de tintas, conexões e acabamentos.',
  },
];

export function DifferentialsAndAbout() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.diff-card',
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.08,
            ease: 'power2.out',
            immediateRender: false,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.diff-grid',
              start: 'top 88%',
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
      id="diferenciais"
      ref={sectionRef}
      className="scroll-mt-24 py-16 sm:py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-16 sm:mb-20">
          <div className="lg:col-span-6">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-50 text-gt-blue border border-blue-200 mb-3">
              Sobre a GT Materiais de Construção
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-5">
              Tradição, estoque completo e parceria com quem constrói
            </h2>
            <p className="text-base text-slate-600 leading-relaxed mb-4">
              Na <strong className="text-slate-900">GT Materiais de Construção</strong>, unimos atendimento próximo, conhecimento técnico e um portfólio completo de marcas consagradas para atender desde pequenos reparos até grandes obras em São Joaquim e região serrana.
            </p>
            <p className="text-base text-slate-600 leading-relaxed mb-7">
              Com 2 unidades na cidade e logística própria, garantimos agilidade na cotação e pontualidade na entrega para que sua equipe não perca tempo.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={buildWhatsAppLink(
                  'Olá! Gostaria de falar com um especialista da GT Materiais de Construção.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white bg-gt-red hover:bg-gt-red-hover transition-colors shadow-sm"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Falar com um Especialista</span>
              </a>
              <a
                href="#unidades"
                className="inline-flex items-center px-5 py-3 rounded-xl text-sm font-bold text-gt-blue bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-colors"
              >
                Ver Unidades em São Joaquim
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200 aspect-[16/10]">
              <img
                src="/assets/images/fachada.gt.jpg"
                alt="Loja GT Materiais de Construção em São Joaquim - SC"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-white/95 backdrop-blur-md rounded-xl px-4 py-3 shadow-lg border border-slate-200/80">
                <p className="text-xs font-bold uppercase tracking-wider text-gt-red">
                  Unidade Matriz — Centro
                </p>
                <p className="text-sm font-bold text-slate-900">
                  Rua Marcos Batista, 714 · São Joaquim - SC
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="diff-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DIFFERENTIALS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="diff-card rounded-2xl bg-slate-50 border border-slate-200/90 p-6 hover:bg-white hover:shadow-lg hover:border-gt-blue/40 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gt-blue text-white flex items-center justify-center mb-4 shadow-sm">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
