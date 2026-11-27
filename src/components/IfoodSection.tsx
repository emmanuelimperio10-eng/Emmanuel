import React from 'react';
import { ExternalLink, MapPin, ShoppingBag } from 'lucide-react';
import { STORE_INFO } from '../data/doceriaCatalog';

export function IfoodSection() {
  return (
    <section
      id="ifood"
      className="py-16 sm:py-20 bg-[#D6ECFC] border-t border-[#B8DAFA]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1E6094]">
          Pedido pelo iFood
        </p>

        <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#102B48] leading-tight [text-wrap:balance]">
          Prefere pedir pelo iFood? Receba nossos doces direto em casa.
        </h2>

        <p className="text-base sm:text-lg text-[#3D5A78] leading-relaxed max-w-2xl mx-auto">
          Você também encontra os bolos vulcão, fatias, brownies, cookies e
          pizza brownies da Doceria da Mila na nossa loja oficial do iFood, com
          entrega prática para a sua região.
        </p>

        <div className="inline-flex items-center justify-center gap-2 text-sm text-[#3D5A78]">
          <MapPin className="w-4 h-4 text-[#8A4F32] shrink-0" aria-hidden="true" />
          <span>Ponte dos Carvalhos · Cabo de Santo Agostinho - PE</span>
        </div>

        <div className="pt-3">
          <a
            href={STORE_INFO.ifoodUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#102B48] hover:bg-[#1E6094] text-[#FFFFFF] text-sm sm:text-base font-semibold shadow-sm transition-colors"
          >
            <ShoppingBag className="w-4 h-4 text-[#9FD2F7]" aria-hidden="true" />
            <span>Pedir pelo iFood</span>
            <ExternalLink className="w-4 h-4 text-[#9FD2F7]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
