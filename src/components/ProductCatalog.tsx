import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calculator, Layers, Plus, Sparkles } from 'lucide-react';
import { OBRA_STAGES, ObraStage, PRODUCT_CATEGORIES } from '../data/catalog';
import { buildWhatsAppLink } from '../data/company';
import { WhatsAppIcon } from './WhatsAppIcon';

gsap.registerPlugin(ScrollTrigger);

interface ProductCatalogProps {
  selectedCategories: string[];
  onToggleCategory: (categoryId: string) => void;
  onAppendEstimate: (estimateLine: string, categoryId: string) => void;
}

export function ProductCatalog({
  selectedCategories,
  onToggleCategory,
  onAppendEstimate,
}: ProductCatalogProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStage, setActiveStage] = useState<ObraStage>('todos');
  const [calcType, setCalcType] = useState<'piso' | 'tinta'>('piso');
  const [areaM2, setAreaM2] = useState('25');

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.catalog-card',
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power2.out',
            immediateRender: false,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.catalog-grid',
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  const filteredCategories =
    activeStage === 'todos'
      ? PRODUCT_CATEGORIES
      : PRODUCT_CATEGORIES.filter((cat) => cat.stage === activeStage);

  const parsedArea = Math.max(0, Number(areaM2.replace(',', '.')) || 0);
  const estimateText =
    calcType === 'piso'
      ? parsedArea > 0
        ? `Aprox. ${(parsedArea * 1.1).toFixed(1)} m² de piso/revestimento (já com +10% de margem de recorte)`
        : 'Informe a área em m²'
      : parsedArea > 0
        ? `Aprox. ${Math.ceil((parsedArea * 2) / 10)}L de tinta (estimativa para 2 demãos)`
        : 'Informe a área em m²';

  const handleAddAndScroll = (categoryId: string) => {
    if (!selectedCategories.includes(categoryId)) {
      onToggleCategory(categoryId);
    }
    const target = document.getElementById('orcamento');
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleIncludeEstimate = () => {
    if (parsedArea <= 0) return;
    const categoryId = calcType === 'piso' ? 'pisos-revestimentos' : 'tintas-acabamentos';
    const line =
      calcType === 'piso'
        ? `- Pisos/Revestimentos: área de ${parsedArea}m² -> ${estimateText}`
        : `- Pintura/Tintas: área de ${parsedArea}m² -> ${estimateText}`;
    onAppendEstimate(line, categoryId);
    document.getElementById('orcamento')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="produtos"
      ref={sectionRef}
      className="scroll-mt-24 py-16 sm:py-24 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-8 sm:mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-red-50 text-gt-red border border-red-200 mb-3">
            <Layers className="w-3.5 h-3.5" />
            Catálogo de Orçamento Rápido
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            Tudo para a sua obra, do básico ao acabamento
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Filtre por etapa da construção, cote direto no WhatsApp ou adicione à sua lista personalizada.
          </p>
        </div>

        {/* Filtro Rápido por Etapa da Obra */}
        <div
          role="tablist"
          aria-label="Filtrar categorias por etapa da obra"
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
        >
          {OBRA_STAGES.map((stage) => {
            const active = activeStage === stage.id;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveStage(stage.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                  active
                    ? 'bg-gt-blue text-white border-gt-blue shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-gt-blue/50 hover:text-gt-blue'
                }`}
              >
                {stage.label}
              </button>
            );
          })}
        </div>

        <div className="catalog-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredCategories.map((category) => {
            const isSelected = selectedCategories.includes(category.id);
            const waUrl = buildWhatsAppLink(
              `Olá! Gostaria de cotar materiais da categoria *${category.title}* na GT Materiais de Construção.`
            );

            return (
              <article
                key={category.id}
                className="catalog-card group bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="relative h-52 overflow-hidden bg-slate-100">
                  <img
                    src={category.localImage}
                    alt={category.imageAlt}
                    loading="lazy"
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (img.dataset.fallbackApplied) return;
                      img.dataset.fallbackApplied = 'true';
                      img.src = category.image;
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-xs font-bold bg-white/95 text-gt-blue shadow-sm">
                    {category.tag}
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{category.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {category.description}
                  </p>

                  <ul className="flex flex-wrap gap-1.5 mb-6">
                    {category.highlights.map((item) => (
                      <li
                        key={item}
                        className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-700"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white bg-gt-red hover:bg-gt-red-hover transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>Cotar no WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleAddAndScroll(category.id)}
                      className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-blue-50 text-gt-blue border-gt-blue'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-gt-blue hover:text-gt-blue'
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                      <span>{isSelected ? 'Na lista' : 'Lista'}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}

          {/* Card especial para B2B / Lista Completa */}
          <article className="catalog-card rounded-2xl bg-gradient-to-br from-gt-blue to-gt-navy text-white p-7 flex flex-col justify-between shadow-lg">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/15 text-blue-100 mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                Obras & Empreiteiros (B2B)
              </span>
              <h3 className="text-2xl font-extrabold text-white mb-3">
                Tem uma lista completa de obra ou reforma?
              </h3>
              <p className="text-sm text-blue-100 leading-relaxed mb-6">
                Envie seu levantamento de materiais ou fale direto com nossa equipe comercial para negociar prazos, entrega programada e condições especiais para construtores.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href="#orcamento"
                className="w-full inline-flex items-center justify-center px-5 py-3 rounded-xl text-sm font-bold text-gt-navy bg-white hover:bg-slate-100 transition-colors"
              >
                Preencher Lista de Materiais
              </a>
              <a
                href={buildWhatsAppLink(
                  'Olá! Sou construtor/empreiteiro e gostaria de cotar uma lista completa de materiais com a GT.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white bg-whatsapp hover:bg-whatsapp-hover transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Atendimento B2B WhatsApp</span>
              </a>
            </div>
          </article>
        </div>

        {/* Micro-Estimador Rápido de m² */}
        <div className="mt-10 rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-start gap-3.5 max-w-md">
            <div className="w-11 h-11 rounded-xl bg-blue-50 text-gt-blue flex items-center justify-center shrink-0">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                Estimador Rápido de Metragem (m²)
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                Calcule uma estimativa inicial de piso ou tinta e inclua direto na sua lista de orçamento.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex rounded-xl border border-slate-200 p-1 bg-slate-50">
              <button
                type="button"
                onClick={() => setCalcType('piso')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  calcType === 'piso' ? 'bg-gt-blue text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Piso (+10%)
              </button>
              <button
                type="button"
                onClick={() => setCalcType('tinta')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  calcType === 'tinta' ? 'bg-gt-blue text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Tinta (2 demãos)
              </button>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="calc-m2" className="text-xs font-bold text-slate-700">
                Área (m²):
              </label>
              <input
                id="calc-m2"
                type="number"
                min="1"
                step="0.5"
                value={areaM2}
                onChange={(e) => setAreaM2(e.target.value)}
                className="w-20 rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-gt-blue"
              />
            </div>

            <div className="text-xs sm:text-sm font-semibold text-gt-blue bg-blue-50 px-3.5 py-2 rounded-xl border border-blue-200">
              {estimateText}
            </div>

            <button
              type="button"
              onClick={handleIncludeEstimate}
              disabled={parsedArea <= 0}
              className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gt-red hover:bg-gt-red-hover disabled:opacity-50 transition-colors cursor-pointer"
            >
              Incluir na lista
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
