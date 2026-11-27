import React from 'react';
import { Clock, CreditCard, Instagram, MessageCircle } from 'lucide-react';
import { CATEGORIES, CategoryId, STORE_INFO } from '../data/doceriaCatalog';

interface StoreInfoFooterProps {
  onNavigate: (sectionId: string) => void;
  onSelectCategory: (cat: CategoryId) => void;
}

export function StoreInfoFooter({
  onNavigate,
  onSelectCategory,
}: StoreInfoFooterProps) {
  return (
    <footer
      id="contato"
      className="bg-[#0A1D33] text-[#EEF7FE] border-t border-[#9FD2F7]/25"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#9FD2F7]/15">
          {/* Brand & Direct WhatsApp */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <img
                src="/assets/doceria/logo_mila.png"
                alt="Logo Doceria da Mila"
                className="w-14 h-14 rounded-full object-cover border-2 border-[#9FD2F7]/60"
              />
              <div>
                <h2 className="font-display text-2xl font-bold text-[#FFFFFF]">
                  {STORE_INFO.name}
                </h2>
                <p className="text-xs uppercase tracking-[0.16em] text-[#9FD2F7]">
                  Confeitaria Artesanal
                </p>
              </div>
            </div>

            <p className="text-sm text-[#D6ECFC]/80 leading-relaxed max-w-md">
              Doces preparados artesanalmente com massa fofinha, recheios
              generosos e atendimento direto no WhatsApp.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={`https://wa.me/${STORE_INFO.whatsappE164}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#9FD2F7] hover:bg-[#FFFFFF] text-[#102B48] text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp {STORE_INFO.whatsappDisplay}</span>
              </a>

              <a
                href={STORE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#9FD2F7]/35 hover:bg-[#9FD2F7]/15 text-[#FFFFFF] text-sm font-semibold transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#9FD2F7]" aria-hidden="true" />
                <span>{STORE_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Categories */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9FD2F7]">
              Categorias
            </h3>
            <ul className="space-y-2 text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <a
                    href="#cardapio"
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectCategory(cat.id);
                      onNavigate('#cardapio');
                    }}
                    className="text-[#D6ECFC]/80 hover:text-[#FFFFFF] transition-colors"
                  >
                    {cat.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours & Payment */}
          <div className="md:col-span-4 space-y-4">
            <div className="space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9FD2F7] flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Horários de funcionamento</span>
              </h3>
              <p className="text-sm text-[#D6ECFC]/80 leading-relaxed">
                {STORE_INFO.scheduleSummary}
              </p>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9FD2F7] flex items-center gap-1.5">
                <CreditCard className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Formas de pagamento</span>
              </h3>
              <p className="text-sm text-[#D6ECFC]/80">
                {STORE_INFO.paymentSummary}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#D6ECFC]/60">
          <p>© {new Date().getFullYear()} {STORE_INFO.name}. Todos os direitos reservados.</p>
          <p>Pedidos diretos via WhatsApp · {STORE_INFO.whatsappDisplay}</p>
        </div>
      </div>
    </footer>
  );
}
