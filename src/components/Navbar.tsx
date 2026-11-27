import React, { useState } from 'react';
import { Menu, ShoppingCart, X } from 'lucide-react';
import { STORE_INFO } from '../data/doceriaCatalog';

interface NavbarProps {
  totalItems: number;
  subtotal: number;
  onNavigate: (sectionId: string) => void;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Vitrine', href: '#vitrine' },
  { label: 'Cardápio', href: '#cardapio' },
  { label: 'iFood', href: '#ifood' },
  { label: 'Avaliações', href: '#avaliacoes' },
  { label: 'Contato', href: '#contato' },
];

export function Navbar({
  totalItems,
  onNavigate,
  onOpenCart,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#D6ECFC]/95 backdrop-blur-md border-b border-[#9FD2F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#inicio');
          }}
          className="flex items-center gap-3 shrink-0 group"
        >
          <img
            src="/assets/doceria/logo_mila.png"
            alt="Logo Doceria da Mila"
            className="w-11 h-11 rounded-full object-cover border-2 border-[#FFFFFF] shadow-xs"
          />
          <div className="leading-tight">
            <span className="font-display text-xl sm:text-2xl font-bold text-[#102B48] tracking-tight block">
              {STORE_INFO.name}
            </span>
            <span className="text-[11px] uppercase tracking-[0.16em] text-[#8A4F32] font-semibold hidden sm:block">
              Confeitaria Artesanal
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.href);
              }}
              className="text-sm font-semibold text-[#102B48]/80 hover:text-[#1E6094] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions — Cart Icon Only */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Abrir carrinho (${totalItems} ${totalItems === 1 ? 'item' : 'itens'})`}
            className="relative w-10 h-10 rounded-full bg-[#102B48] hover:bg-[#1E6094] text-[#FFFFFF] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ShoppingCart className="w-4 h-4" aria-hidden="true" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#8A4F32] text-[#FFFFFF] text-[10px] font-bold flex items-center justify-center tabular-nums border border-[#D6ECFC]">
                {totalItems}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            className="md:hidden p-2 rounded-lg border border-[#9FD2F7] bg-[#EEF7FE] text-[#102B48] hover:bg-[#FFFFFF] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Compact Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Menu móvel"
          className="md:hidden border-t border-[#9FD2F7] bg-[#EEF7FE] px-4 py-4 space-y-2"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.href);
              }}
              className="block py-2 px-3 rounded-lg text-sm font-semibold text-[#102B48] hover:bg-[#D6ECFC]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
