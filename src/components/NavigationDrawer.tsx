import React, { useEffect, useState } from 'react';
import {
  Briefcase,
  CalendarHeart,
  ChevronDown,
  ChevronRight,
  Clock,
  Gift,
  Heart,
  Home,
  Info,
  LayoutGrid,
  ShoppingBag,
  Sparkles,
  User as UserIcon,
  X,
} from 'lucide-react';
import { NazranaLogo } from './NazranaLogo';

export type DrawerSectionKey =
  | 'collections'
  | 'traditional'
  | 'corporate'
  | 'build'
  | 'occasion'
  | 'shopping'
  | 'account'
  | 'about';

export type DrawerNavActionId =
  | 'home'
  // Collections
  | 'collections:all'
  | 'collections:her'
  | 'collections:him'
  | 'collections:anyone'
  | 'collections:modern-aesthetic'
  | 'collections:luxury'
  | 'collections:cute-coquette'
  | 'collections:minimalist'
  | 'collections:hobby-interest'
  | 'collections:personalised'
  // Traditional Gifting
  | 'traditional:her'
  | 'traditional:him'
  | 'traditional:festive'
  | 'traditional:wedding'
  | 'traditional:bridesmaid'
  | 'traditional:diwali'
  | 'traditional:rakhi'
  | 'traditional:housewarming'
  | 'traditional:ethnic-accessories'
  // Corporate Gifting
  | 'corporate:hampers'
  | 'corporate:welcome-kits'
  | 'corporate:client-appreciation'
  | 'corporate:festive'
  | 'corporate:bulk-orders'
  | 'corporate:custom'
  | 'corporate:enquiry'
  // Build Your Own
  | 'build:hamper'
  | 'build:personalise'
  | 'build:memories'
  | 'build:cards'
  // Shop by Occasion
  | 'occasion:birthday'
  | 'occasion:anniversary'
  | 'occasion:wedding'
  | 'occasion:engagement'
  | 'occasion:valentines-day'
  | 'occasion:raksha-bandhan'
  | 'occasion:diwali'
  | 'occasion:christmas'
  | 'occasion:housewarming'
  | 'occasion:baby-shower'
  | 'occasion:graduation'
  | 'occasion:just-because'
  // My Shopping
  | 'shopping:wishlist'
  | 'shopping:cart'
  | 'shopping:recently-viewed'
  | 'shopping:orders'
  // My Account
  | 'account:profile'
  | 'account:addresses'
  | 'account:auth'
  // About NAZRANA
  | 'about:story'
  | 'about:contact'
  | 'about:faqs'
  | 'about:shipping'
  | 'about:returns'
  | 'about:privacy';

interface DrawerMenuItem {
  id: DrawerNavActionId;
  label: string;
  badge?: number;
}

interface DrawerSection {
  key: DrawerSectionKey;
  title: string;
  icon: React.ReactNode;
  collapsible: boolean;
  items: DrawerMenuItem[];
}

interface NavigationDrawerProps {
  open: boolean;
  onClose: () => void;
  activeItemId: DrawerNavActionId | null;
  onSelectItem: (id: DrawerNavActionId) => void;
  userName?: string | null;
  isSignedIn: boolean;
  onOpenAuth: () => void;
  wishlistCount: number;
  cartCount: number;
  recentlyViewedCount: number;
}

export const NavigationDrawer: React.FC<NavigationDrawerProps> = ({
  open,
  onClose,
  activeItemId,
  onSelectItem,
  userName,
  isSignedIn,
  onOpenAuth,
  wishlistCount,
  cartCount,
  recentlyViewedCount,
}) => {
  const [expanded, setExpanded] = useState<Record<DrawerSectionKey, boolean>>({
    collections: true,
    traditional: false,
    corporate: true,
    build: true,
    occasion: false,
    shopping: true,
    account: true,
    about: false,
  });

  // Auto-expand section containing the currently active item when opening
  useEffect(() => {
    if (!open || !activeItemId || activeItemId === 'home') return;
    const prefix = activeItemId.split(':')[0] as DrawerSectionKey;
    if (prefix in expanded) {
      setExpanded((prev) => (prev[prefix] ? prev : { ...prev, [prefix]: true }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, activeItemId]);

  // Escape key closes drawer & lock background scroll while open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  const toggleSection = (key: DrawerSectionKey) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const sections: DrawerSection[] = [
    {
      key: 'collections',
      title: 'Collections',
      icon: <LayoutGrid className="w-4 h-4 text-[#755B49]" aria-hidden="true" />,
      collapsible: true,
      items: [
        { id: 'collections:all', label: 'All Collections' },
        { id: 'collections:her', label: 'Gift for Her' },
        { id: 'collections:him', label: 'Gift for Him' },
        { id: 'collections:anyone', label: 'Gift for Anyone' },
        { id: 'collections:modern-aesthetic', label: 'Modern & Aesthetic' },
        { id: 'collections:luxury', label: 'Luxury Hampers' },
        { id: 'collections:cute-coquette', label: 'Cute & Coquette' },
        { id: 'collections:minimalist', label: 'Minimalist Gifts' },
        { id: 'collections:hobby-interest', label: 'Hobby & Interest' },
        { id: 'collections:personalised', label: 'Personalised Gifts' },
      ],
    },
    {
      key: 'traditional',
      title: 'Traditional Gifting',
      icon: <Sparkles className="w-4 h-4 text-[#755B49]" aria-hidden="true" />,
      collapsible: true,
      items: [
        { id: 'traditional:her', label: 'Traditional Gifts for Her' },
        { id: 'traditional:him', label: 'Traditional Gifts for Him' },
        { id: 'traditional:festive', label: 'Festive Hampers' },
        { id: 'traditional:wedding', label: 'Wedding Hampers' },
        { id: 'traditional:bridesmaid', label: 'Bridesmaid Hampers' },
        { id: 'traditional:diwali', label: 'Diwali Gifts' },
        { id: 'traditional:rakhi', label: 'Rakhi Gifts' },
        { id: 'traditional:housewarming', label: 'Housewarming Gifts' },
        { id: 'traditional:ethnic-accessories', label: 'Ethnic Accessories' },
      ],
    },
    {
      key: 'corporate',
      title: 'Corporate Gifting',
      icon: <Briefcase className="w-4 h-4 text-[#755B49]" aria-hidden="true" />,
      collapsible: true,
      items: [
        { id: 'corporate:hampers', label: 'Corporate Hampers' },
        { id: 'corporate:welcome-kits', label: 'Employee Welcome Kits' },
        { id: 'corporate:client-appreciation', label: 'Client Appreciation Gifts' },
        { id: 'corporate:festive', label: 'Festive Corporate Gifts' },
        { id: 'corporate:bulk-orders', label: 'Bulk Orders' },
        { id: 'corporate:custom', label: 'Custom Corporate Hampers' },
        { id: 'corporate:enquiry', label: 'Corporate Enquiry' },
      ],
    },
    {
      key: 'build',
      title: 'Build Your Own',
      icon: <Gift className="w-4 h-4 text-[#755B49]" aria-hidden="true" />,
      collapsible: false,
      items: [
        { id: 'build:hamper', label: 'Build Your Own Hamper' },
        { id: 'build:personalise', label: 'Personalise Your Gift' },
        { id: 'build:memories', label: 'Add Your Memories' },
        { id: 'build:cards', label: 'Custom Greeting Cards' },
      ],
    },
    {
      key: 'occasion',
      title: 'Shop by Occasion',
      icon: <CalendarHeart className="w-4 h-4 text-[#755B49]" aria-hidden="true" />,
      collapsible: true,
      items: [
        { id: 'occasion:birthday', label: 'Birthday' },
        { id: 'occasion:anniversary', label: 'Anniversary' },
        { id: 'occasion:wedding', label: 'Wedding' },
        { id: 'occasion:engagement', label: 'Engagement' },
        { id: 'occasion:valentines-day', label: "Valentine's Day" },
        { id: 'occasion:raksha-bandhan', label: 'Raksha Bandhan' },
        { id: 'occasion:diwali', label: 'Diwali' },
        { id: 'occasion:christmas', label: 'Christmas' },
        { id: 'occasion:housewarming', label: 'Housewarming' },
        { id: 'occasion:baby-shower', label: 'Baby Shower' },
        { id: 'occasion:graduation', label: 'Graduation' },
        { id: 'occasion:just-because', label: 'Just Because' },
      ],
    },
    {
      key: 'shopping',
      title: 'My Shopping',
      icon: <ShoppingBag className="w-4 h-4 text-[#755B49]" aria-hidden="true" />,
      collapsible: false,
      items: [
        { id: 'shopping:wishlist', label: 'My Wishlist', badge: wishlistCount },
        { id: 'shopping:cart', label: 'My Cart', badge: cartCount },
        { id: 'shopping:recently-viewed', label: 'Recently Viewed', badge: recentlyViewedCount },
        { id: 'shopping:orders', label: 'My Orders' },
      ],
    },
    {
      key: 'account',
      title: 'My Account',
      icon: <UserIcon className="w-4 h-4 text-[#755B49]" aria-hidden="true" />,
      collapsible: false,
      items: [
        { id: 'account:profile', label: 'My Profile' },
        { id: 'account:addresses', label: 'Saved Addresses' },
        { id: 'account:auth', label: isSignedIn ? 'Account & Sign Out' : 'Login / Sign Up' },
      ],
    },
    {
      key: 'about',
      title: 'About NAZRANA',
      icon: <Info className="w-4 h-4 text-[#755B49]" aria-hidden="true" />,
      collapsible: true,
      items: [
        { id: 'about:story', label: 'Our Story' },
        { id: 'about:contact', label: 'Contact Us' },
        { id: 'about:faqs', label: 'FAQs' },
        { id: 'about:shipping', label: 'Shipping Policy' },
        { id: 'about:returns', label: 'Return & Refund Policy' },
        { id: 'about:privacy', label: 'Privacy Policy' },
      ],
    },
  ];

  const firstName = userName?.trim().split(/\s+/)[0];

  const handleItemClick = (id: DrawerNavActionId) => {
    onSelectItem(id);
    onClose();
  };

  const renderBadge = (item: DrawerMenuItem) => {
    if (typeof item.badge !== 'number' || item.badge <= 0) return null;
    const isWishlist = item.id === 'shopping:wishlist';
    return (
      <span
        className={`min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-semibold tabular-nums flex items-center justify-center ${
          isWishlist ? 'bg-[#FF0000] text-white' : 'bg-[#E9DCCB] text-[#403027]'
        }`}
      >
        {item.badge > 99 ? '99+' : item.badge}
      </span>
    );
  };

  const getItemIcon = (id: DrawerNavActionId) => {
    if (id === 'shopping:wishlist')
      return <Heart className="w-3.5 h-3.5 text-[#755B49]" aria-hidden="true" />;
    if (id === 'shopping:cart')
      return <ShoppingBag className="w-3.5 h-3.5 text-[#755B49]" aria-hidden="true" />;
    if (id === 'shopping:recently-viewed')
      return <Clock className="w-3.5 h-3.5 text-[#755B49]" aria-hidden="true" />;
    return null;
  };

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${
        open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!open}
    >
      {/* Subtle dark overlay backdrop — click outside to close */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-[#1E1B18]/45 backdrop-blur-[1px] transition-opacity duration-300 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Full-height left slide-out navigation panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="NAZRANA navigation menu"
        className={`relative h-full w-[86vw] max-w-[350px] sm:w-[368px] sm:max-w-[368px] bg-[#F8F3EC] text-[#403027] shadow-2xl border-r border-[#E9DCCB] flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Top Brand Header */}
        <div className="shrink-0 bg-[#F8F3EC] border-b border-[#E9DCCB] px-5 pt-4 pb-3.5 flex items-start justify-between gap-3">
          <button
            type="button"
            onClick={() => handleItemClick('home')}
            className="text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#755B49]"
            aria-label="NAZRANA Home"
          >
            <NazranaLogo variant="header" showTagline />
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="shrink-0 p-2 -mr-1.5 -mt-0.5 rounded-full text-[#403027] hover:bg-[#E9DCCB]/75 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#755B49]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Amazon-inspired Welcome Banner */}
        <div className="shrink-0 bg-[#403027] text-[#F8F3EC] px-5 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-full bg-[#E9DCCB]/15 border border-[#D9B7B0]/45 flex items-center justify-center shrink-0">
              <UserIcon className="w-4 h-4 text-[#E9DCCB]" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="font-display text-lg leading-tight truncate text-[#F8F3EC]">
                {isSignedIn && firstName
                  ? `Hello, ${firstName}!`
                  : 'Hello, Welcome to NAZRANA!'}
              </p>
              <p className="text-[11px] text-[#E9DCCB]/85 truncate mt-0.5">
                {isSignedIn
                  ? 'Welcome back to your gifting studio'
                  : 'A Feeling, Beautifully Wrapped.'}
              </p>
            </div>
          </div>

          {!isSignedIn && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenAuth();
              }}
              className="shrink-0 px-3 py-1.5 text-[11px] font-medium text-[#403027] bg-[#E9DCCB] rounded-lg hover:bg-[#D9B7B0] transition-colors whitespace-nowrap"
            >
              Sign In
            </button>
          )}
        </div>

        {/* Scrollable Navigation Sections */}
        <nav
          className="flex-1 overflow-y-auto overscroll-contain pb-4"
          aria-label="Shop categories and account"
        >
          {/* 1. HOME — Always FIRST, before Collections */}
          <div className="border-b border-[#E9DCCB] py-1.5">
            <button
              type="button"
              onClick={() => handleItemClick('home')}
              aria-current={activeItemId === 'home' ? 'page' : undefined}
              className={`w-full px-5 py-3 flex items-center justify-between gap-3 text-sm transition-colors text-left border-l-[3px] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#755B49] ${
                activeItemId === 'home'
                  ? 'bg-[#D9B7B0]/30 border-l-[#D9B7B0] text-[#403027] font-semibold'
                  : 'border-l-transparent text-[#403027] font-medium hover:bg-[#E9DCCB]/45'
              }`}
            >
              <span className="flex items-center gap-3">
                <Home className="w-4 h-4 text-[#755B49]" aria-hidden="true" />
                <span>Home</span>
              </span>
              <ChevronRight
                className={`w-3.5 h-3.5 ${
                  activeItemId === 'home' ? 'text-[#403027]' : 'text-[#B5A394]'
                }`}
                aria-hidden="true"
              />
            </button>
          </div>

          {/* 2–9. Structured Sections */}
          {sections.map((section, sectionIdx) => {
            const isOpen = section.collapsible ? expanded[section.key] : true;
            const hasActiveChild = section.items.some((item) => item.id === activeItemId);
            const panelId = `drawer-section-${section.key}`;

            return (
              <div
                key={section.key}
                className={sectionIdx > 0 ? 'border-t border-[#E9DCCB]' : ''}
              >
                {section.collapsible ? (
                  <button
                    type="button"
                    onClick={() => toggleSection(section.key)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className={`w-full px-5 py-3.5 flex items-center justify-between gap-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#755B49] ${
                      section.key === 'corporate'
                        ? 'bg-[#E9DCCB]/25 hover:bg-[#E9DCCB]/50'
                        : 'hover:bg-[#E9DCCB]/40'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      {section.icon}
                      <span
                        className={`text-[11px] uppercase tracking-[0.17em] font-semibold truncate ${
                          hasActiveChild ? 'text-[#403027]' : 'text-[#755B49]'
                        }`}
                      >
                        {section.title}
                      </span>
                      {hasActiveChild && !isOpen && (
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#D9B7B0] shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#755B49] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                ) : (
                  <div className="px-5 pt-3.5 pb-1.5 flex items-center gap-2.5">
                    {section.icon}
                    <span
                      className={`text-[11px] uppercase tracking-[0.17em] font-semibold ${
                        hasActiveChild ? 'text-[#403027]' : 'text-[#755B49]'
                      }`}
                    >
                      {section.title}
                    </span>
                  </div>
                )}

                {isOpen && (
                  <ul id={panelId} className="pb-2">
                    {section.items.map((item) => {
                      const isActive = activeItemId === item.id;
                      const itemIcon = getItemIcon(item.id);

                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => handleItemClick(item.id)}
                            aria-current={isActive ? 'page' : undefined}
                            className={`w-full pl-11 pr-4 py-2.5 flex items-center justify-between gap-3 text-sm transition-colors text-left border-l-[3px] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#755B49] ${
                              isActive
                                ? 'bg-[#D9B7B0]/30 border-l-[#D9B7B0] text-[#403027] font-semibold'
                                : 'border-l-transparent text-[#403027]/90 hover:bg-[#E9DCCB]/45 hover:text-[#403027]'
                            }`}
                          >
                            <span className="flex items-center gap-2 min-w-0">
                              {itemIcon}
                              <span className="truncate">{item.label}</span>
                            </span>

                            <span className="flex items-center gap-1.5 shrink-0">
                              {renderBadge(item)}
                              <ChevronRight
                                className={`w-3.5 h-3.5 ${
                                  isActive ? 'text-[#403027]' : 'text-[#B5A394]'
                                }`}
                                aria-hidden="true"
                              />
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>

        {/* Drawer Footer */}
        <div className="shrink-0 border-t border-[#E9DCCB] bg-[#F3ECE2] px-5 py-3 text-center">
          <p className="font-display italic text-xs text-[#755B49]">
            NAZRANA <span className="font-devanagari not-italic">(नज़राना)</span> — A Feeling, Beautifully Wrapped.
          </p>
        </div>
      </aside>
    </div>
  );
};
