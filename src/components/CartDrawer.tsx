import React from 'react';
import {
  ArrowRight,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { ProductItem, STORE_INFO, formatBRL } from '../data/doceriaCatalog';

interface CartEntry {
  product: ProductItem;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartEntry[];
  subtotal: number;
  onClose: () => void;
  onAdd: (productId: string) => void;
  onDecrement: (productId: string) => void;
  onRemove: (productId: string) => void;
  onCheckoutClick: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  subtotal,
  onClose,
  onAdd,
  onDecrement,
  onRemove,
  onCheckoutClick,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const waUrl =
    items.length > 0
      ? `https://wa.me/${STORE_INFO.whatsappE164}?text=${encodeURIComponent(
          [
            'Olá, Mila! Gostaria de pedir:',
            ...items.map(
              (e) =>
                `• ${e.quantity}x ${e.product.name} (${formatBRL(
                  e.product.price * e.quantity
                )})`
            ),
            `Total: ${formatBRL(subtotal)}`,
          ].join('\n')
        )}`
      : `https://wa.me/${STORE_INFO.whatsappE164}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Resumo do pedido"
      className="fixed inset-0 z-50 flex justify-end bg-[#102B48]/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-[#EEF7FE] border-l border-[#9FD2F7] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 bg-[#102B48] text-[#FFFFFF] flex items-center justify-between border-b border-[#9FD2F7]/30">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#9FD2F7]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-bold">Seu Pedido</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar resumo do pedido"
            className="w-9 h-9 rounded-full bg-[#FFFFFF]/10 hover:bg-[#FFFFFF]/20 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-3">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-3">
              <ShoppingBag className="w-10 h-10 text-[#85C5F2]" aria-hidden="true" />
              <p className="font-display text-2xl font-bold text-[#102B48]">
                Nenhum doce selecionado ainda
              </p>
              <p className="text-sm text-[#3D5A78] max-w-xs">
                Escolha seus favoritos no cardápio para montar seu pedido.
              </p>
            </div>
          ) : (
            items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex items-center gap-3.5 p-3 rounded-2xl bg-[#FFFFFF] border border-[#B8DAFA]"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-xl object-cover shrink-0 bg-[#D6ECFC]"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm text-[#102B48] truncate">
                    {product.name}
                  </p>
                  <p className="text-xs text-[#3D5A78] tabular-nums">
                    {formatBRL(product.price)} cada
                  </p>
                  <p className="text-sm font-bold text-[#8A4F32] mt-0.5 tabular-nums">
                    {formatBRL(product.price * quantity)}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1.5 shrink-0">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#D6ECFC] p-0.5 border border-[#9FD2F7]">
                    <button
                      type="button"
                      onClick={() => onDecrement(product.id)}
                      aria-label={`Diminuir ${product.name}`}
                      className="w-6 h-6 rounded-full bg-[#FFFFFF] text-[#102B48] flex items-center justify-center cursor-pointer"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-5 text-center text-xs font-bold tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onAdd(product.id)}
                      aria-label={`Aumentar ${product.name}`}
                      className="w-6 h-6 rounded-full bg-[#1E6094] text-[#FFFFFF] flex items-center justify-center cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(product.id)}
                    aria-label={`Remover ${product.name}`}
                    className="text-[11px] text-[#3D5A78] hover:text-[#8A4F32] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Remover</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-6 bg-[#FFFFFF] border-t border-[#B8DAFA] space-y-3">
          <div className="flex items-center justify-between text-base">
            <span className="font-semibold text-[#3D5A78]">Total do pedido</span>
            <span className="font-bold text-xl text-[#102B48] tabular-nums">
              {formatBRL(subtotal)}
            </span>
          </div>

          {items.length > 0 && (
            <>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onCheckoutClick();
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#102B48] hover:bg-[#1E6094] text-[#FFFFFF] text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Preencher nome e finalizar</span>
                <ArrowRight className="w-4 h-4 text-[#9FD2F7]" />
              </button>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#1E6094] hover:bg-[#102B48] text-[#FFFFFF] text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#9FD2F7]" aria-hidden="true" />
                <span>Enviar direto no WhatsApp</span>
              </a>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
