import { FormEvent, useRef, useState } from 'react';
import { AlertCircle, Check, ClipboardCopy, ClipboardList, Send } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/catalog';
import { COMPANY, buildWhatsAppLink } from '../data/company';
import { WhatsAppIcon } from './WhatsAppIcon';

interface QuickQuoteBuilderProps {
  selectedCategories: string[];
  onToggleCategory: (categoryId: string) => void;
  materialsList: string;
  onChangeMaterialsList: (value: string) => void;
}

export function QuickQuoteBuilder({
  selectedCategories,
  onToggleCategory,
  materialsList,
  onChangeMaterialsList,
}: QuickQuoteBuilderProps) {
  const [name, setName] = useState('');
  const [customerType, setCustomerType] = useState<'residencial' | 'b2b'>('residencial');
  const [preferredUnit, setPreferredUnit] = useState(
    'Matriz — Rua Marcos Batista, 714 (Centro)'
  );
  const [validationError, setValidationError] = useState('');
  const [copied, setCopied] = useState(false);
  const listInputRef = useRef<HTMLTextAreaElement>(null);

  const selectedLabels = PRODUCT_CATEGORIES.filter((cat) =>
    selectedCategories.includes(cat.id)
  ).map((cat) => cat.title);

  const composeMessage = () => {
    const lines: string[] = [
      'Olá! Gostaria de solicitar um orçamento rápido na *GT Materiais de Construção*:',
      '',
      `*Nome / Responsável:* ${name.trim() || 'Não informado'}`,
      `*Perfil:* ${
        customerType === 'b2b'
          ? 'Obra / Construtor / Empreiteiro (B2B)'
          : 'Reforma / Construção Residencial'
      }`,
      `*Unidade de preferência:* ${preferredUnit}`,
    ];

    if (selectedLabels.length > 0) {
      lines.push(`*Categorias de interesse:* ${selectedLabels.join(', ')}`);
    }

    if (materialsList.trim()) {
      lines.push('', '*Lista de materiais / observações:*', materialsList.trim());
    }

    return lines.join('\n');
  };

  const hasContent = selectedLabels.length > 0 || materialsList.trim().length > 0;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!hasContent) {
      setValidationError(
        'Selecione pelo menos uma categoria ou descreva os materiais da sua obra para enviar o orçamento.'
      );
      listInputRef.current?.focus();
      return;
    }
    setValidationError('');
    const url = buildWhatsAppLink(composeMessage());
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopySummary = async () => {
    if (!hasContent) {
      setValidationError(
        'Adicione categorias ou itens na lista antes de copiar o resumo.'
      );
      listInputRef.current?.focus();
      return;
    }
    setValidationError('');
    try {
      await navigator.clipboard.writeText(composeMessage());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback silencioso caso clipboard não esteja disponível
    }
  };

  return (
    <section
      id="orcamento"
      className="scroll-mt-24 py-16 sm:py-24 bg-gradient-to-b from-slate-50 to-white border-t border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-red-50 text-gt-red border border-red-200 mb-3">
              <ClipboardList className="w-3.5 h-3.5" />
              Orçamento Rápido
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
              Envie sua lista de materiais direto no WhatsApp
            </h2>
            <p className="text-base text-slate-600 leading-relaxed mb-6">
              Monte sua solicitação em segundos. Nossa equipe comercial recebe sua lista organizada e retorna com valores, prazos de entrega e condições de pagamento.
            </p>

            <div className="rounded-2xl bg-blue-50/80 border border-blue-200 p-5 space-y-3">
              <p className="text-sm font-bold text-gt-blue">
                Atendimento direto da equipe GT:
              </p>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-gt-red shrink-0" />
                  <span>WhatsApp Comercial: <strong>{COMPANY.whatsappDisplay}</strong></span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-gt-red shrink-0" />
                  <span>Matriz: <strong>{COMPANY.units[0].phoneDisplay}</strong> · Filial: <strong>{COMPANY.units[1].phoneDisplay}</strong></span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-gt-red shrink-0" />
                  <span>Condições especiais para construtores e empreiteiros</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl shadow-xl shadow-slate-900/5 border border-slate-200 p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="quote-name"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Seu nome ou empresa
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex: João Silva / Construtora Serra"
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-gt-blue focus:border-gt-blue"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-unit"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Unidade de preferência
                  </label>
                  <select
                    id="quote-unit"
                    value={preferredUnit}
                    onChange={(e) => setPreferredUnit(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-gt-blue focus:border-gt-blue"
                  >
                    <option value="Matriz — Rua Marcos Batista, 714 (Centro)">
                      Matriz — Rua Marcos Batista, 714 (Centro)
                    </option>
                    <option value="Filial — Av. Irineu Bornhausen, 1330">
                      Filial — Av. Irineu Bornhausen, 1330
                    </option>
                    <option value="Entrega direta na obra em São Joaquim / Região">
                      Entrega direta na obra
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <span className="block text-sm font-semibold text-slate-800 mb-2">
                  Tipo de atendimento
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setCustomerType('residencial')}
                    className={`px-4 py-2.5 rounded-xl text-sm font-semibold border text-left transition-all cursor-pointer ${
                      customerType === 'residencial'
                        ? 'bg-blue-50 border-gt-blue text-gt-blue ring-1 ring-gt-blue'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    Reforma / Casa Própria
                  </button>
                  <button
                    type="button"
                    onClick={() => setCustomerType('b2b')}
                    className={`px-4 py-2.5 rounded-xl text-sm font-semibold border text-left transition-all cursor-pointer ${
                      customerType === 'b2b'
                        ? 'bg-blue-50 border-gt-blue text-gt-blue ring-1 ring-gt-blue'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    Obra / Empreiteiro (B2B)
                  </button>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-sm font-semibold text-slate-800">
                    Categorias da sua lista
                  </span>
                  {selectedLabels.length > 0 && (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-50 text-gt-red border border-red-200">
                      {selectedLabels.length}{' '}
                      {selectedLabels.length === 1 ? 'selecionada' : 'selecionadas'}
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {PRODUCT_CATEGORIES.map((category) => {
                    const active = selectedCategories.includes(category.id);
                    return (
                      <button
                        key={category.id}
                        type="button"
                        onClick={() => {
                          onToggleCategory(category.id);
                          setValidationError('');
                        }}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                          active
                            ? 'bg-gt-red text-white border-gt-red shadow-sm'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-gt-red/50'
                        }`}
                      >
                        {active && <Check className="w-3.5 h-3.5" />}
                        <span>{category.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="quote-list"
                  className="block text-sm font-semibold text-slate-800 mb-1.5"
                >
                  Descreva os materiais ou quantidades
                </label>
                <textarea
                  ref={listInputRef}
                  id="quote-list"
                  rows={4}
                  value={materialsList}
                  onChange={(e) => {
                    onChangeMaterialsList(e.target.value);
                    if (validationError) setValidationError('');
                  }}
                  placeholder="Ex: 30 sacos de cimento, 10 barras de ferro 3/8, 2 latas de tinta Suvinil 18L Branco Neve, tubos Amanco 100mm..."
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-gt-blue focus:border-gt-blue"
                />
              </div>

              {validationError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs sm:text-sm font-medium text-red-700"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{validationError}</span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl text-base font-bold text-white bg-whatsapp hover:bg-whatsapp-hover shadow-lg shadow-emerald-600/20 transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>Enviar no WhatsApp ({COMPANY.whatsappDisplay})</span>
                  <Send className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-xl text-sm font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span className="text-emerald-700">Copiado!</span>
                    </>
                  ) : (
                    <>
                      <ClipboardCopy className="w-4 h-4" />
                      <span>Copiar resumo</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
