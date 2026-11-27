import React, { useEffect } from 'react';
import { Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { CATEGORIES, ProductItem, formatBRL } from '../data/doceriaCatalog';

interface ProductModalProps {
  product: ProductItem | null;
  quantity: number;
  onClose: () => void;
  onAdd: (productId: string) => void;
  onDecrement: (productId: string) => void;
  onGoToOrder: () => void;
}

export function ProductModal({
  product,
  quantity,
  onClose,
  onAdd,
  onDecrement,
  onGoToOrder,
}: ProductModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const categoryLabel =
    CATEGORIES.find((c) => c.id === product.category)?.label ?? 'Doceria';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#102B48]/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#EEF7FE] rounded-3xl overflow-hidden border border-[#9FD2F7] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar detalhes do produto"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#FFFFFF]/95 hover:bg-[#102B48] text-[#102B48] hover:text-[#FFFFFF] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="bg-[#D6ECFC] aspect-[4/3] max-h-[400px] w-full overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1E6094]">
              {categoryLabel}
            </span>
            <div className="mt-1 flex items-baseline justify-between gap-4">
              <h3
                id="modal-product-title"
                className="font-display text-2xl sm:text-3xl font-bold text-[#102B48]"
              >
                {product.name}
              </h3>
              <span className="text-xl sm:text-2xl font-bold text-[#8A4F32] tabular-nums shrink-0">
                {formatBRL(product.price)}
              </span>
            </div>
            <p className="mt-3 text-sm sm:text-base text-[#3D5A78] leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="pt-4 border-t border-[#B8DAFA] flex flex-wrap items-center justify-between gap-3">
            {quantity === 0 ? (
              <button
                type="button"
                onClick={() => onAdd(product.id)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#102B48] hover:bg-[#1E6094] text-[#FFFFFF] text-sm font-semibold transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4 text-[#9FD2F7]" />
                <span>Adicionar ao pedido</span>
              </button>
            ) : (
              <div className="inline-flex items-center gap-2 rounded-full bg-[#D6ECFC] border border-[#9FD2F7] p-1">
                <button
                  type="button"
                  onClick={() => onDecrement(product.id)}
                  aria-label="Remover uma unidade"
                  className="w-9 h-9 rounded-full bg-[#FFFFFF] hover:bg-[#102B48] hover:text-[#FFFFFF] text-[#102B48] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="min-w-[28px] text-center text-sm font-bold text-[#102B48] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => onAdd(product.id)}
                  aria-label="Adicionar uma unidade"
                  className="w-9 h-9 rounded-full bg-[#1E6094] hover:bg-[#102B48] text-[#FFFFFF] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                onClose();
                onGoToOrder();
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#B8DAFA] bg-[#FFFFFF] hover:bg-[#D6ECFC] text-[#102B48] text-sm font-semibold transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-[#1E6094]" aria-hidden="true" />
              <span>Ver meu pedido</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
