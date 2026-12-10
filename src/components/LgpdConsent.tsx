import { useEffect, useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { COMPANY } from '../data/company';

const CONSENT_KEY = 'gt_lgpd_consent_v1';

interface LgpdConsentProps {
  privacyModalOpen: boolean;
  onOpenPrivacyModal: () => void;
  onClosePrivacyModal: () => void;
}

export function LgpdConsent({
  privacyModalOpen,
  onOpenPrivacyModal,
  onClosePrivacyModal,
}: LgpdConsentProps) {
  const [bannerVisible, setBannerVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_KEY);
      if (!saved) setBannerVisible(true);
    } catch {
      setBannerVisible(true);
    }
  }, []);

  useEffect(() => {
    if (!privacyModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClosePrivacyModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [privacyModalOpen, onClosePrivacyModal]);

  const handleAccept = () => {
    try {
      window.localStorage.setItem(CONSENT_KEY, 'accepted');
    } catch {
      // Ignora erro caso localStorage esteja indisponível
    }
    setBannerVisible(false);
  };

  return (
    <>
      {bannerVisible && (
        <aside
          aria-label="Aviso de Cookies e Privacidade"
          className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-md z-50 rounded-2xl bg-slate-900/95 backdrop-blur-md text-slate-100 border border-slate-700/80 shadow-2xl p-4 sm:p-5"
        >
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm leading-relaxed">
              <p className="font-semibold text-white mb-1">Privacidade e Cookies (LGPD)</p>
              <p className="text-slate-300">
                Utilizamos apenas recursos essenciais para melhorar sua navegação e agilizar o atendimento via WhatsApp.{' '}
                <button
                  type="button"
                  onClick={onOpenPrivacyModal}
                  className="underline text-blue-300 hover:text-white font-semibold cursor-pointer"
                >
                  Política de Privacidade
                </button>
                .
              </p>
              <div className="mt-3 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleAccept}
                  className="px-4 py-1.5 rounded-lg bg-gt-red hover:bg-gt-red-hover text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Entendi e aceitar
                </button>
                <button
                  type="button"
                  onClick={onOpenPrivacyModal}
                  className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
                >
                  Saiba mais
                </button>
              </div>
            </div>
          </div>
        </aside>
      )}

      {privacyModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
          onClick={onClosePrivacyModal}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-7 text-slate-700"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200 mb-4">
              <h3 id="privacy-modal-title" className="text-lg font-extrabold text-slate-900">
                Política de Privacidade — LGPD
              </h3>
              <button
                type="button"
                onClick={onClosePrivacyModal}
                aria-label="Fechar política de privacidade"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-sm leading-relaxed">
              <p>
                A <strong>{COMPANY.legalName}</strong> (CNPJ <strong>{COMPANY.cnpj}</strong>) respeita a sua privacidade e atua em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).
              </p>
              <p>
                <strong>1. Coleta de dados:</strong> Este site não armazena dados pessoais em banco de dados próprio. As informações preenchidas no montador de lista de materiais (nome, perfil da obra e lista de itens) são usadas exclusivamente no seu navegador para gerar a mensagem enviada por você ao nosso WhatsApp comercial ({COMPANY.whatsappDisplay}).
              </p>
              <p>
                <strong>2. Cookies e armazenamento local:</strong> Utilizamos armazenamento local estritamente necessário para registrar sua ciência sobre este aviso de privacidade.
              </p>
              <p>
                <strong>3. Contato do controlador:</strong> Para dúvidas sobre seus dados, entre em contato pelo e-mail{' '}
                <a href={`mailto:${COMPANY.email}`} className="text-gt-blue font-semibold underline">
                  {COMPANY.email}
                </a>{' '}
                ou presencialmente na Matriz ({COMPANY.units[0].address}, {COMPANY.city}).
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  handleAccept();
                  onClosePrivacyModal();
                }}
                className="px-5 py-2.5 rounded-xl bg-gt-blue hover:bg-gt-blue-bright text-white text-sm font-bold transition-colors cursor-pointer"
              >
                Fechar e aceitar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
