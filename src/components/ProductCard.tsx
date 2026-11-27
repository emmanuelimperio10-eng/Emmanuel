import React, { useState } from 'react';
import { Eye, Minus, Plus } from 'lucide-react';
import { ProductItem, formatBRL } from '../data/doceriaCatalog';

interface ProductCardProps {
  product: ProductItem;
  quantity: number;
  onAdd: (productId: string) => void;
  onDecrement: (productId: string) => void;
  onInspect: (product: ProductItem) => void;
}

export function ProductCard({
  product,
  quantity,
  onAdd,
  onDecrement,
  onInspect,
}: ProductCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <article
      className={`group rounded-2xl border bg-[#FFFFFF] overflow-hidden transition-all flex flex-col ${
        quantity > 0
          ? 'border-[#1E6094] ring-2 ring-[#9FD2F7] shadow-sm'
          : 'border-[#B8DAFA] hover:border-[#85C5F2]'
      }`}
    >
      {/* Large, clearly visible photo on top */}
      <div className="relative w-full aspect-[4/3] bg-[#D6ECFC] overflow-hidden">
        {!imgError ? (
          <button
            type="button"
            onClick={() => onInspect(product)}
            aria-label={`Ampliar foto de ${product.name}`}
            className="w-full h-full block cursor-pointer focus:outline-none"
          >
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
          </button>
        ) : (
          <div className="w-full h-full flex items-center justify-center px-4 text-center text-xs text-[#3D5A78]">
            {product.name}
          </div>
        )}

        <button
          type="button"
          onClick={() => onInspect(product)}
          aria-label={`Ampliar imagem de ${product.name}`}
          className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#102B48]/85 hover:bg-[#102B48] text-[#FFFFFF] text-[11px] font-medium backdrop-blur-xs transition-colors cursor-pointer"
        >
          <Eye className="w-3 h-3 text-[#9FD2F7]" aria-hidden="true" />
          <span>Ampliar</span>
        </button>
      </div>

      {/* Structured Content */}
      <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-start justify-between gap-3">
            <button
              type="button"
              onClick={() => onInspect(product)}
              className="text-left cursor-pointer group-hover:text-[#1E6094] transition-colors"
            >
              <h4 className="font-display text-xl font-bold text-[#102B48] leading-snug">
                {product.name}
              </h4>
            </button>

            <span className="font-bold text-base text-[#8A4F32] tabular-nums shrink-0 pt-0.5">
              {formatBRL(product.price)}
            </span>
          </div>

          <p className="mt-1.5 text-sm text-[#3D5A78] leading-relaxed line-clamp-2">
            {product.description}
          </p>
        </div>

        <div className="pt-2.5 border-t border-[#D6ECFC] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onInspect(product)}
            className="text-xs font-semibold text-[#3D5A78] hover:text-[#102B48] transition-colors cursor-pointer"
          >
            Ver detalhes
          </button>

          {quantity === 0 ? (
            <button
              type="button"
              onClick={() => onAdd(product.id)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#102B48] hover:bg-[#1E6094] text-[#FFFFFF] text-xs font-semibold transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-[#9FD2F7]" aria-hidden="true" />
              <span>Adicionar</span>
            </button>
          ) : (
            <div className="inline-flex items-center gap-2 rounded-full bg-[#D6ECFC] border border-[#9FD2F7] p-1">
              <button
                type="button"
                onClick={() => onDecrement(product.id)}
                aria-label={`Remover uma unidade de ${product.name}`}
                className="w-7 h-7 rounded-full bg-[#FFFFFF] hover:bg-[#102B48] hover:text-[#FFFFFF] text-[#102B48] flex items-center justify-center transition-colors cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="min-w-[20px] text-center text-xs font-bold text-[#102B48] tabular-nums">
                {quantity}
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
}
