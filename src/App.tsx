import React, { useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import {
  CategoryId,
  PRODUCTS,
  ProductItem,
  formatBRL,
  getStoreOpenStatus,
} from './data/doceriaCatalog';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { OrderSection } from './components/OrderSection';
import { IfoodSection } from './components/IfoodSection';
import { ReviewsSection } from './components/ReviewsSection';
import { StoreInfoFooter } from './components/StoreInfoFooter';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';

const STORAGE_KEY = 'doceria_mila_cart_v2';

export function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [inspectedProduct, setInspectedProduct] = useState<ProductItem | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [openStatus, setOpenStatus] = useState(() => getStoreOpenStatus());

  const [cartQuantities, setCartQuantities] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return {};
      const parsed = JSON.parse(saved) as Record<string, number>;
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cartQuantities));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartQuantities]);

  useEffect(() => {
    const timer = setInterval(() => {
      setOpenStatus(getStoreOpenStatus());
    }, 60_000);
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAdd = (productId: string) => {
    setCartQuantities((prev) => ({
      ...prev,
      [productId]: Math.min((prev[productId] ?? 0) + 1, 30),
    }));
  };

  const handleDecrement = (productId: string) => {
    setCartQuantities((prev) => {
      const nextQty = (prev[productId] ?? 0) - 1;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[productId];
        return copy;
      }
      return { ...prev, [productId]: nextQty };
    });
  };

  const handleRemove = (productId: string) => {
    setCartQuantities((prev) => {
      const copy = { ...prev };
      delete copy[productId];
      return copy;
    });
  };

  const handleClearCart = () => {
    setCartQuantities({});
  };

  const cartItems = useMemo(() => {
    return PRODUCTS.filter((p) => (cartQuantities[p.id] ?? 0) > 0).map(
      (product) => ({
        product,
        quantity: cartQuantities[product.id],
      })
    );
  }, [cartQuantities]);

  const totalItems = useMemo(
    () => cartItems.reduce((sum, entry) => sum + entry.quantity, 0),
    [cartItems]
  );

  const subtotal = useMemo(
    () =>
      cartItems.reduce(
        (sum, entry) => sum + entry.product.price * entry.quantity,
        0
      ),
    [cartItems]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#EEF7FE] text-[#102B48] flex flex-col">
        <Navbar
          totalItems={totalItems}
          subtotal={subtotal}
          onNavigate={scrollToSection}
          onOpenCart={() => setIsCartOpen(true)}
        />

        <main className="flex-1">
          <HeroSection
            openStatus={openStatus}
            cartQuantities={cartQuantities}
            onExploreMenu={() => scrollToSection('#cardapio')}
            onGoToOrder={() => scrollToSection('#pedido')}
            onAdd={handleAdd}
            onDecrement={handleDecrement}
            onInspectProduct={setInspectedProduct}
          />

          {/* Side-by-Side Menu (8 cols) + Sticky Always-Visible Order Panel (4 cols) */}
          <section className="py-14 sm:py-18 bg-[#EEF7FE]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-8">
                  <MenuSection
                    products={PRODUCTS}
                    selectedCategory={selectedCategory}
                    cartQuantities={cartQuantities}
                    onSelectCategory={setSelectedCategory}
                    onAdd={handleAdd}
                    onDecrement={handleDecrement}
                    onInspectProduct={setInspectedProduct}
                  />
                </div>

                <div className="lg:col-span-4">
                  <OrderSection
                    items={cartItems}
                    subtotal={subtotal}
                    onAdd={handleAdd}
                    onDecrement={handleDecrement}
                    onRemove={handleRemove}
                    onClearCart={handleClearCart}
                  />
                </div>
              </div>
            </div>
          </section>

          <IfoodSection />

          <ReviewsSection />
        </main>

        <StoreInfoFooter
          onNavigate={scrollToSection}
          onSelectCategory={(cat) => setSelectedCategory(cat)}
        />

        {/* Mobile Sticky Order Bar */}
        {totalItems > 0 && (
          <div className="lg:hidden sticky bottom-3 z-30 mx-3 mb-3">
            <div className="bg-[#102B48] text-[#FFFFFF] rounded-2xl px-4 py-3 shadow-xl border border-[#9FD2F7]/30 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="flex items-center gap-2.5 text-left cursor-pointer"
              >
                <div className="w-9 h-9 rounded-full bg-[#1E6094] text-[#FFFFFF] flex items-center justify-center shrink-0">
                  <ShoppingBag className="w-4 h-4 text-[#9FD2F7]" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-xs text-[#9FD2F7] block">
                    {totalItems} {totalItems === 1 ? 'item' : 'itens'} no pedido
                  </span>
                  <span className="font-bold text-sm tabular-nums">
                    {formatBRL(subtotal)}
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('#pedido')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#9FD2F7] hover:bg-[#FFFFFF] text-[#102B48] text-xs font-semibold shrink-0 cursor-pointer"
              >
                <span>Fechar pedido</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        <ProductModal
          product={inspectedProduct}
          quantity={
            inspectedProduct ? cartQuantities[inspectedProduct.id] ?? 0 : 0
          }
          onClose={() => setInspectedProduct(null)}
          onAdd={handleAdd}
          onDecrement={handleDecrement}
          onGoToOrder={() => scrollToSection('#pedido')}
        />

        <CartDrawer
          isOpen={isCartOpen}
          items={cartItems}
          subtotal={subtotal}
          onClose={() => setIsCartOpen(false)}
          onAdd={handleAdd}
          onDecrement={handleDecrement}
          onRemove={handleRemove}
          onCheckoutClick={() => scrollToSection('#pedido')}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
