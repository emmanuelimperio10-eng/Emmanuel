import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import {
  ProductItem,
  STORE_INFO,
  formatBRL,
} from '../data/doceriaCatalog';

interface CartEntry {
  product: ProductItem;
  quantity: number;
}

interface OrderSectionProps {
  items: CartEntry[];
  subtotal: number;
  onAdd: (productId: string) => void;
  onDecrement: (productId: string) => void;
  onRemove: (productId: string) => void;
  onClearCart: () => void;
}

interface ConfirmedOrder {
  orderCode: string;
  customerName: string;
  total: number;
  whatsappUrl: string;
}

export function OrderSection({
  items,
  subtotal,
  onAdd,
  onDecrement,
  onRemove,
  onClearCart,
}: OrderSectionProps) {
  const [customerName, setCustomerName] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<'retirada' | 'entrega'>('retirada');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'mercado-pago'>('pix');
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  const totalUnits = useMemo(
    () => items.reduce((sum, entry) => sum + entry.quantity, 0),
    [items]
  );

  const buildWhatsAppLink = (orderCode?: string) => {
    const lines = [
      `Olá, Mila! Gostaria de fazer um pedido${orderCode ? ` (${orderCode})` : ''}:`,
      '',
      ...items.map(
        (entry) =>
          `• ${entry.quantity}x ${entry.product.name} — ${formatBRL(
            entry.product.price * entry.quantity
          )}`
      ),
      '',
      `Total: ${formatBRL(subtotal)}`,
      `Nome: ${customerName.trim() || 'Cliente'}`,
      `Recebimento: ${
        deliveryMethod === 'entrega'
          ? `Entrega (${deliveryAddress.trim() || 'a combinar'})`
          : 'Retirada na loja'
      }`,
      `Pagamento: ${paymentMethod === 'pix' ? 'Pix' : 'Saldo Mercado Pago'}`,
    ];

    if (notes.trim()) {
      lines.push(`Observações: ${notes.trim()}`);
    }

    return `https://wa.me/${STORE_INFO.whatsappE164}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (items.length === 0) {
      setErrorMessage('Adicione pelo menos um doce do cardápio antes de enviar.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          deliveryMethod,
          deliveryAddress,
          paymentMethod,
          notes,
          items: items.map((entry) => ({
            id: entry.product.id,
            quantity: entry.quantity,
          })),
        }),
      });

      const data = (await res.json()) as {
        error?: string;
        order?: { orderCode: string; customerName: string; total: number };
      };

      if (!res.ok || !data.order) {
        setErrorMessage(
          data.error ?? 'Verifique os campos preenchidos e tente novamente.'
        );
        return;
      }

      const waUrl = buildWhatsAppLink(data.order.orderCode);
      setConfirmedOrder({
        orderCode: data.order.orderCode,
        customerName: data.order.customerName,
        total: data.order.total,
        whatsappUrl: waUrl,
      });
      onClearCart();
      setNotes('');
    } catch {
      setErrorMessage('Não foi possível registrar seu pedido agora.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <aside
      id="pedido"
      aria-label="Resumo e envio do pedido"
      className="lg:sticky lg:top-24 bg-[#FFFFFF] rounded-3xl border border-[#B8DAFA] shadow-sm overflow-hidden"
    >
      {/* Top Panel Header */}
      <div className="px-5 py-4 bg-[#102B48] text-[#FFFFFF] flex items-center justify-between gap-3 border-b border-[#9FD2F7]/30">
        <div className="flex items-center gap-2.5">
          <ShoppingBag className="w-5 h-5 text-[#9FD2F7]" aria-hidden="true" />
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold leading-none">
              Seu Pedido
            </h2>
            <p className="text-[11px] text-[#9FD2F7] mt-1">
              {totalUnits === 0
                ? 'Adicione doces ao lado'
                : `${totalUnits} ${totalUnits === 1 ? 'item selecionado' : 'itens selecionados'}`}
            </p>
          </div>
        </div>

        {subtotal > 0 && (
          <div className="text-right">
            <span className="text-[10px] uppercase tracking-wider text-[#9FD2F7] block">
              Total
            </span>
            <span className="font-bold text-lg text-[#FFFFFF] tabular-nums">
              {formatBRL(subtotal)}
            </span>
          </div>
        )}
      </div>

      <div className="p-5 space-y-5">
        {confirmedOrder && (
          <div className="rounded-2xl bg-[#D6ECFC] border border-[#85C5F2] p-4 space-y-3">
            <div className="flex items-start gap-2.5">
              <CheckCircle2
                className="w-5 h-5 text-[#1E6094] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="text-sm">
                <p className="font-bold text-[#102B48]">
                  Pedido {confirmedOrder.orderCode} pronto!
                </p>
                <p className="text-xs text-[#3D5A78] mt-0.5">
                  Agora clique abaixo para enviar a mensagem direto no WhatsApp da Mila.
                </p>
              </div>
            </div>

            <a
              href={confirmedOrder.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#1E6094] hover:bg-[#102B48] text-[#FFFFFF] text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Abrir WhatsApp e enviar pedido</span>
            </a>

            <button
              type="button"
              onClick={() => setConfirmedOrder(null)}
              className="w-full text-center text-xs font-semibold text-[#3D5A78] hover:text-[#102B48] cursor-pointer"
            >
              Fazer novo pedido
            </button>
          </div>
        )}

        {/* Selected Items List */}
        {items.length === 0 ? (
          <div className="rounded-2xl bg-[#EEF7FE] border border-dashed border-[#9FD2F7] p-5 text-center space-y-3">
            <p className="text-sm text-[#3D5A78]">
              Seu pedido ainda está vazio. Clique em{' '}
              <strong className="text-[#102B48]">+ Adicionar</strong> em qualquer
              doce da vitrine ou do cardápio.
            </p>
            <a
              href={`https://wa.me/${STORE_INFO.whatsappE164}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full border border-[#B8DAFA] bg-[#FFFFFF] hover:bg-[#D6ECFC] text-[#102B48] text-xs font-semibold transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#1E6094]" aria-hidden="true" />
              <span>Tirar dúvida no WhatsApp</span>
            </a>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="max-h-60 overflow-y-auto pr-1 space-y-2.5">
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#EEF7FE] border border-[#B8DAFA]"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 rounded-lg object-cover shrink-0 bg-[#D6ECFC]"
                  />

                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-[#102B48] truncate">
                      {product.name}
                    </p>
                    <p className="text-xs font-semibold text-[#8A4F32] tabular-nums">
                      {formatBRL(product.price * quantity)}
                    </p>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => onDecrement(product.id)}
                      aria-label={`Diminuir ${product.name}`}
                      className="w-6 h-6 rounded-full bg-[#FFFFFF] border border-[#B8DAFA] hover:bg-[#102B48] hover:text-[#FFFFFF] flex items-center justify-center text-[#102B48] transition-colors cursor-pointer"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-5 text-center text-xs font-bold text-[#102B48] tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onAdd(product.id)}
                      aria-label={`Aumentar ${product.name}`}
                      className="w-6 h-6 rounded-full bg-[#1E6094] hover:bg-[#102B48] text-[#FFFFFF] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemove(product.id)}
                      aria-label={`Remover ${product.name}`}
                      className="ml-0.5 p-1 text-[#3D5A78]/70 hover:text-[#8A4F32] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-[#D6ECFC] text-sm">
              <span className="text-[#3D5A78] font-medium">Subtotal</span>
              <span className="font-bold text-lg text-[#102B48] tabular-nums">
                {formatBRL(subtotal)}
              </span>
            </div>
          </div>
        )}

        {/* Phone-Free Quick WhatsApp Checkout Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5 pt-2 border-t border-[#D6ECFC]">
          <div>
            <label
              htmlFor="order-name"
              className="block text-xs font-semibold uppercase tracking-wider text-[#3D5A78] mb-1.5"
            >
              Seu nome *
            </label>
            <input
              id="order-name"
              type="text"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Como podemos te chamar?"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#EEF7FE] border border-[#B8DAFA] text-sm text-[#102B48] placeholder:text-[#3D5A78]/55 focus:outline-none focus:ring-2 focus:ring-[#1E6094]"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setDeliveryMethod('retirada')}
              className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                deliveryMethod === 'retirada'
                  ? 'bg-[#102B48] border-[#102B48] text-[#FFFFFF]'
                  : 'bg-[#EEF7FE] border-[#B8DAFA] text-[#3D5A78] hover:border-[#1E6094]'
              }`}
            >
              Retirada na loja
            </button>
            <button
              type="button"
              onClick={() => setDeliveryMethod('entrega')}
              className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                deliveryMethod === 'entrega'
                  ? 'bg-[#102B48] border-[#102B48] text-[#FFFFFF]'
                  : 'bg-[#EEF7FE] border-[#B8DAFA] text-[#3D5A78] hover:border-[#1E6094]'
              }`}
            >
              Entrega
            </button>
          </div>

          {deliveryMethod === 'entrega' && (
            <div>
              <label
                htmlFor="order-address"
                className="block text-xs font-semibold uppercase tracking-wider text-[#3D5A78] mb-1.5"
              >
                Endereço de entrega *
              </label>
              <input
                id="order-address"
                type="text"
                required
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                placeholder="Rua, número, bairro e ponto de referência"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#EEF7FE] border border-[#B8DAFA] text-sm text-[#102B48] placeholder:text-[#3D5A78]/55 focus:outline-none focus:ring-2 focus:ring-[#1E6094]"
              />
            </div>
          )}

          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-[#3D5A78] mb-1.5">
              Pagamento
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setPaymentMethod('pix')}
                className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                  paymentMethod === 'pix'
                    ? 'bg-[#D6ECFC] border-[#1E6094] text-[#102B48]'
                    : 'bg-[#EEF7FE] border-[#B8DAFA] text-[#3D5A78]'
                }`}
              >
                Pix
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('mercado-pago')}
                className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                  paymentMethod === 'mercado-pago'
                    ? 'bg-[#D6ECFC] border-[#1E6094] text-[#102B48]'
                    : 'bg-[#EEF7FE] border-[#B8DAFA] text-[#3D5A78]'
                }`}
              >
                Mercado Pago
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="order-notes"
              className="block text-xs font-semibold uppercase tracking-wider text-[#3D5A78] mb-1.5"
            >
              Observações (opcional)
            </label>
            <textarea
              id="order-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Recado, horário aproximado..."
              className="w-full px-3.5 py-2 rounded-xl bg-[#EEF7FE] border border-[#B8DAFA] text-sm text-[#102B48] placeholder:text-[#3D5A78]/55 focus:outline-none focus:ring-2 focus:ring-[#1E6094]"
            />
          </div>

          {errorMessage && (
            <p
              role="alert"
              className="text-xs text-[#8A4F32] bg-[#FFF5F0] border border-[#E5B8A8] rounded-xl p-2.5"
            >
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting || items.length === 0}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#1E6094] hover:bg-[#102B48] disabled:opacity-50 text-[#FFFFFF] text-sm font-semibold transition-colors cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-[#9FD2F7]" aria-hidden="true" />
            <span>
              {submitting ? 'Gerando pedido...' : 'Concluir pedido no WhatsApp'}
            </span>
          </button>

          <p className="text-[11px] text-center text-[#3D5A78]">
            Sem precisar digitar telefone: o pedido vai direto para o WhatsApp{' '}
            <strong className="text-[#102B48]">{STORE_INFO.whatsappDisplay}</strong>.
          </p>
        </form>
      </div>
    </aside>
  );
}
