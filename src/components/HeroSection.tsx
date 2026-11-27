import React from 'react';
import {
  ArrowRight,
  Clock,
  Eye,
  Minus,
  Plus,
} from 'lucide-react';
import heroBlueCampaignImg from '../assets/images/hero_doceria_campaign_1795790951107.jpg';
import {
  PRODUCTS,
  ProductItem,
  STORE_INFO,
  StoreOpenStatus,
  formatBRL,
} from '../data/doceriaCatalog';

interface HeroSectionProps {
  openStatus: StoreOpenStatus;
  cartQuantities: Record<string, number>;
  onExploreMenu: () => void;
  onGoToOrder: () => void;
  onAdd: (productId: string) => void;
  onDecrement: (productId: string) => void;
  onInspectProduct: (product: ProductItem) => void;
}

const VITRINE_IDS = [
  'vulcao-choco-supreme',
  'combo-chocolatra',
  'pizza-brownie-kinder-bueno',
];

export function HeroSection({
  openStatus,
  cartQuantities,
  onExploreMenu,
  onGoToOrder,
  onAdd,
  onDecrement,
  onInspectProduct,
}: HeroSectionProps) {
  const vitrineItems = VITRINE_IDS.map((id) =>
    PRODUCTS.find((p) => p.id === id)
  ).filter((item): item is ProductItem => Boolean(item));

  return (
    <>
      {/* Editorial Light Sky Blue Hero */}
      <section
        id="inicio"
        className="relative overflow-hidden bg-gradient-to-b from-[#D6ECFC] to-[#EEF7FE] border-b border-[#B8DAFA]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Editorial Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                <span className="uppercase tracking-[0.18em] text-[#1E6094]">
                  {STORE_INFO.name}
                </span>
                <span aria-hidden="true" className="text-[#9FD2F7]">
                  |
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#3D5A78]">
                  <Clock className="w-3.5 h-3.5 text-[#1E6094]" aria-hidden="true" />
                  <span>
                    <strong className="text-[#102B48]">
                      {openStatus.statusLabel}
                    </strong>{' '}
                    · {openStatus.detailText}
                  </span>
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-[#102B48] leading-[1.06] tracking-tight [text-wrap:balance]">
                Pequenos momentos, grandes sabores.
              </h1>

              <p className="text-base sm:text-lg text-[#3D5A78] leading-relaxed max-w-xl">
                Bolos vulcão, fatias recheadas, brownies úmidos, cookies e
                pizza brownies preparados artesanalmente para deixar o seu dia
                mais doce — com pedido simples direto para o WhatsApp da Mila.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onExploreMenu}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#102B48] hover:bg-[#1E6094] text-[#FFFFFF] text-sm font-semibold transition-colors cursor-pointer shadow-xs"
                >
                  <span>Explorar cardápio</span>
                  <ArrowRight className="w-4 h-4 text-[#9FD2F7]" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onGoToOrder}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#1E6094] hover:bg-[#102B48] text-[#FFFFFF] text-sm font-semibold transition-colors cursor-pointer shadow-xs"
                >
                  <span>Montar pedido</span>
                </button>
              </div>
            </div>

            {/* Large Editorial Hero Image */}
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden border-2 border-[#FFFFFF] bg-[#D6ECFC] aspect-[4/3] shadow-lg">
                <img
                  src={heroBlueCampaignImg}
                  alt="Mesa artesanal da Doceria da Mila com bolos e doces frescos"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strictly 3-Item Vitrine in Light Blue */}
      <section
        id="vitrine"
        className="py-12 sm:py-16 bg-[#D6ECFC] border-b border-[#B8DAFA]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1E6094]">
                Vitrine da Mila
              </p>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#102B48]">
                As três sobremesas mais pedidas para adoçar o seu dia
              </h2>
            </div>
            <button
              type="button"
              onClick={onExploreMenu}
              className="self-start sm:self-auto inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E6094] hover:text-[#102B48] transition-colors cursor-pointer"
            >
              <span>Ver todos os {PRODUCTS.length} itens</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {vitrineItems.map((product) => {
              const qty = cartQuantities[product.id] ?? 0;
              return (
                <article
                  key={product.id}
                  className="group bg-[#FFFFFF] rounded-2xl border border-[#B8DAFA] overflow-hidden flex flex-col shadow-xs hover:shadow-md transition-shadow"
                >
                  {/* Large Clean Product Photo */}
                  <div className="relative aspect-[4/3] bg-[#EEF7FE] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => onInspectProduct(product)}
                      className="w-full h-full block cursor-pointer focus:outline-none"
                      aria-label={`Ampliar foto de ${product.name}`}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => onInspectProduct(product)}
                      aria-label={`Ver foto ampliada de ${product.name}`}
                      className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#102B48]/85 hover:bg-[#102B48] text-[#FFFFFF] text-[11px] font-medium backdrop-blur-xs transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#9FD2F7]" aria-hidden="true" />
                      <span>Ver foto</span>
                    </button>
                  </div>

                  {/* Details */}
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-2xl font-bold text-[#102B48] leading-snug">
                          {product.name}
                        </h3>
                        <span className="font-bold text-base text-[#8A4F32] tabular-nums shrink-0 pt-0.5">
                          {formatBRL(product.price)}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-[#3D5A78] leading-relaxed line-clamp-2">
                        {product.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#D6ECFC] flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onInspectProduct(product)}
                        className="text-xs font-semibold text-[#3D5A78] hover:text-[#102B48] transition-colors cursor-pointer"
                      >
                        Detalhes
                      </button>

                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => onAdd(product.id)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#102B48] hover:bg-[#1E6094] text-[#FFFFFF] text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5 text-[#9FD2F7]" aria-hidden="true" />
                          <span>Adicionar</span>
                        </button>
                      ) : (
                        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#D6ECFC] border border-[#9FD2F7] p-1">
                          <button
                            type="button"
                            onClick={() => onDecrement(product.id)}
                            aria-label={`Remover uma unidade de ${product.name}`}
                            className="w-7 h-7 rounded-full bg-[#FFFFFF] hover:bg-[#102B48] hover:text-[#FFFFFF] text-[#102B48] flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="min-w-[22px] text-center text-xs font-bold text-[#102B48] tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onAdd(product.id)}
                            aria-label={`Adicionar mais uma unidade de ${product.name}`}
                            className="w-7 h-7 rounded-full bg-[#1E6094] hover:bg-[#102B48] text-[#FFFFFF] flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
