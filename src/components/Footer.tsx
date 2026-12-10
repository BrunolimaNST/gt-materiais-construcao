import { Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY, buildWhatsAppLink } from '../data/company';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  onOpenPrivacyModal: () => void;
}

export function Footer({ onOpenPrivacyModal }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="site-footer"
      className="bg-slate-950 text-slate-300 pt-14 pb-8 border-t border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-slate-800/90">
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex items-center bg-white rounded-xl px-4 py-2.5 shadow-sm">
              <img
                src="/assets/logo/logo.gt.png"
                alt="Logo GT Materiais de Construção"
                className="h-11 w-auto"
              />
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Do alicerce ao acabamento em São Joaquim e região. Loja associada à rede{' '}
              <strong className="text-white">{COMPANY.networkName}</strong> com 2 unidades para atender sua obra.
            </p>
            <a
              href={COMPANY.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-blue-300 transition-colors"
            >
              <Instagram className="w-4 h-4 text-gt-red" />
              <span>{COMPANY.instagramHandle}</span>
            </a>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Navegação
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#inicio" className="hover:text-white transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#produtos" className="hover:text-white transition-colors">
                  Produtos
                </a>
              </li>
              <li>
                <a href="#marcas" className="hover:text-white transition-colors">
                  Marcas Parceiras
                </a>
              </li>
              <li>
                <a href="#diferenciais" className="hover:text-white transition-colors">
                  Diferenciais
                </a>
              </li>
              <li>
                <a href="#orcamento" className="hover:text-white transition-colors">
                  Orçamento Rápido
                </a>
              </li>
              <li>
                <a href="#unidades" className="hover:text-white transition-colors">
                  Unidades
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Nossas Unidades
            </h4>
            <ul className="space-y-3.5 text-sm text-slate-400">
              {COMPANY.units.map((unit) => (
                <li key={unit.id} className="flex items-start gap-2">
                  <MapPin
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      unit.isPrimary ? 'text-gt-red' : 'text-blue-400'
                    }`}
                  />
                  <div>
                    <strong className="text-white block">{unit.name}</strong>
                    <span className="block">{unit.address}</span>
                    <span className="block text-xs text-slate-500">{unit.cityState}</span>
                    <a
                      href={unit.phoneHref}
                      className="inline-block text-xs font-semibold text-slate-300 hover:text-white mt-0.5"
                    >
                      Tel: {unit.phoneDisplay}
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Atendimento
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={buildWhatsAppLink('Olá! Gostaria de solicitar um orçamento.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-whatsapp font-semibold hover:underline"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp: {COMPANY.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY.units[0].phoneHref}
                  className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-gt-red" />
                  <span>Matriz: {COMPANY.units[0].phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY.units[1].phoneHref}
                  className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-blue-400" />
                  <span>Filial: {COMPANY.units[1].phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>{COMPANY.email}</span>
                </a>
              </li>
              <li className="text-xs text-slate-400 pt-1">
                {COMPANY.hours.daysLabel}: {COMPANY.hours.morning} e {COMPANY.hours.afternoon}
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            &copy; {currentYear} {COMPANY.legalName} · CNPJ {COMPANY.cnpj}. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenPrivacyModal}
              className="hover:text-slate-300 underline cursor-pointer"
            >
              Política de Privacidade (LGPD)
            </button>
            <span>Desenvolvido por NotusSoft</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
