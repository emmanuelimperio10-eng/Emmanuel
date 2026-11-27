import React from 'react';
import { CATEGORIES, CategoryId, ProductItem } from '../data/doceriaCatalog';
import { ProductCard } from './ProductCard';

interface MenuSectionProps {
  products: ProductItem[];
  selectedCategory: CategoryId | 'all';
  cartQuantities: Record<string, number>;
  onSelectCategory: (cat: CategoryId | 'all') => void;
  onAdd: (productId: string) => void;
  onDecrement: (productId: string) => void;
  onInspectProduct: (product: ProductItem) => void;
}

export function MenuSection({
  products,
  selectedCategory,
  cartQuantities,
  onSelectCategory,
  onAdd,
  onDecrement,
  onInspectProduct,
}: MenuSectionProps) {
  const visibleCategories = CATEGORIES.filter(
    (cat) => selectedCategory === 'all' || cat.id === selectedCategory
  );

  return (
    <div id="cardapio" className="space-y-8">
      {/* Header + Minimal Filter Bar */}
      <div className="space-y-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1E6094]">
            Cardápio Completo
          </p>
          <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#102B48]">
            Escolha seus doces favoritos
          </h2>
        </div>

        {/* Clean Single-Row Category Filter */}
        <div
          role="tablist"
          aria-label="Filtrar cardápio por categoria"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => onSelectCategory('all')}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#102B48] text-[#FFFFFF]'
                : 'bg-[#FFFFFF] text-[#3D5A78] border border-[#B8DAFA] hover:border-[#1E6094] hover:text-[#102B48]'
            }`}
          >
            Todos ({products.length})
          </button>

          {CATEGORIES.map((cat) => {
            const count = products.filter((p) => p.category === cat.id).length;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#102B48] text-[#FFFFFF]'
                    : 'bg-[#FFFFFF] text-[#3D5A78] border border-[#B8DAFA] hover:border-[#1E6094] hover:text-[#102B48]'
                }`}
              >
                {cat.label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Groups with Side-by-Side Items Grid */}
      <div className="space-y-10">
        {visibleCategories.map((category) => {
          const items = products.filter((p) => p.category === category.id);
          if (items.length === 0) return null;

          return (
            <section
              key={category.id}
              aria-labelledby={`cat-${category.id}`}
              className="space-y-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-[#B8DAFA]">
                <h3
                  id={`cat-${category.id}`}
                  className="font-display text-2xl sm:text-3xl font-bold text-[#102B48]"
                >
                  {category.editorialTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#3D5A78]">
                  {category.subtitle}
                </p>
              </div>

              {/* Side-by-side 2-column grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                {items.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    quantity={cartQuantities[product.id] ?? 0}
                    onAdd={onAdd}
                    onDecrement={onDecrement}
                    onInspect={onInspectProduct}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
