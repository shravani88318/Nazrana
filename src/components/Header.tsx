import React from 'react';
import { Heart, Menu, ShoppingBag } from 'lucide-react';
import { NazranaLogo } from './NazranaLogo';

export type ActiveSection =
  | 'storefront'
  | 'collections'
  | 'builder'
  | 'corporate'
  | 'tracking'
  | 'account'
  | 'wishlist'
  | 'admin';

interface HeaderProps {
  activeView: ActiveSection;
  onNavigate: (view: ActiveSection) => void;
  cartCount: number;
  wishlistCount: number;
  isAdminUser: boolean;
  onOpenCart: () => void;
  onOpenDrawer: () => void;
  isDrawerOpen: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  activeView,
  onNavigate,
  cartCount,
  wishlistCount,
  isAdminUser,
  onOpenCart,
  onOpenDrawer,
  isDrawerOpen,
}) => {
  const navItems: { id: ActiveSection; label: string; isActive: boolean }[] = [
    { id: 'collections', label: 'Collections', isActive: activeView === 'collections' },
    { id: 'builder', label: 'Build Hamper', isActive: activeView === 'builder' },
    {
      id: 'account',
      label: 'Account & Orders',
      isActive: activeView === 'account' || activeView === 'tracking',
    },
    ...(isAdminUser
      ? [{ id: 'admin' as ActiveSection, label: 'Admin', isActive: activeView === 'admin' }]
      : []),
  ];

  const handleSelect = (id: ActiveSection) => {
    onNavigate(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isWishlistActive = activeView === 'wishlist';

  return (
    <header className="sticky top-0 z-40 bg-[#F8F3EC]/95 backdrop-blur-sm border-b border-[#E9DCCB]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3 sm:gap-6">
        {/* Zone 1: Hamburger Menu Icon + NAZRANA (नज़राना) Brand Wordmark */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0 min-w-0">
          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label={isDrawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isDrawerOpen}
            title="Menu"
            className="inline-flex items-center justify-center w-9 h-9 -ml-1.5 rounded-lg text-[#403027] hover:bg-[#E9DCCB]/75 active:scale-95 transition-all shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#755B49]"
          >
            <Menu className="w-[22px] h-[22px]" strokeWidth={1.85} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => handleSelect('storefront')}
            aria-label="NAZRANA — A Feeling, Beautifully Wrapped."
            title="NAZRANA — A Feeling, Beautifully Wrapped."
            className="shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#755B49]"
          >
            <NazranaLogo variant="header" />
          </button>
        </div>

        {/* Zone 2: Concise single-line nav links (Account & Orders unified; Admin shown only to authorised admin) */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-normal text-[#755B49]">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b ${
                item.isActive
                  ? 'text-[#403027] font-medium border-[#755B49]'
                  : 'border-transparent hover:text-[#403027] hover:border-[#D9B7B0]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Wishlist Heart + Bag button */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('wishlist')}
            aria-label={`Open wishlist (${wishlistCount} saved)`}
            title="My Wishlist"
            className={`group relative inline-flex items-center justify-center w-9 h-9 rounded-full border transition-all duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF0000] shrink-0 ${
              isWishlistActive
                ? 'bg-white border-[#FF0000]/30 shadow-xs'
                : 'bg-white/80 border-[#E9DCCB] hover:border-[#B5A394] hover:bg-white'
            }`}
          >
            <Heart
              className={`w-[18px] h-[18px] transition-colors ${
                isWishlistActive
                  ? 'text-[#FF0000] fill-[#FF0000]'
                  : 'text-[#403027] group-hover:text-[#FF0000]'
              }`}
              strokeWidth={1.8}
              aria-hidden="true"
            />
            {wishlistCount > 0 && (
              <span
                key={wishlistCount}
                className="animate-wishlist-pop absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#FF0000] text-white text-[10px] font-bold flex items-center justify-center leading-none tabular-nums shadow-xs ring-2 ring-[#F8F3EC]"
              >
                {wishlistCount > 99 ? '99+' : wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 text-xs font-medium text-[#F8F3EC] bg-[#403027] rounded-lg hover:bg-[#5A4437] transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#755B49]"
          >
            <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Bag ({cartCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
};
