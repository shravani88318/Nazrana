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
  IndianRupee,
  Info,
  LayoutGrid,
  Package,
  ShoppingBag,
  Sparkles,
  User as UserIcon,
  Users,
  X,
} from 'lucide-react';
import { NazranaLogo } from './NazranaLogo';

export type DrawerSectionKey =
  | 'collections'
  | 'occasion'
  | 'recipient'
  | 'budget'
  | 'traditional'
  | 'corporate'
  | 'more'
  | 'about';

export type DrawerNavActionId =
  | 'home'
  // 2. Collections (Main Hub + 7 Curated Collections)
  | 'collections:all'
  | 'collections:the-outfit-affair'
  | 'collections:self-care-sundays'
  | 'collections:shop-by-brand'
  | 'collections:bestie-forever'
  | 'collections:corporate-elegance'
  | 'collections:desi-traditions'
  | 'collections:love-notes'
  | 'collections:little-luxuries'
  // 3. Build Your Own Hamper
  | 'build:hamper'
  // 4. Shop by Occasion
  | 'occasion:birthday'
  | 'occasion:anniversary'
  | 'occasion:wedding'
  | 'occasion:engagement'
  | 'occasion:valentines-day'
  | 'occasion:raksha-bandhan'
  | 'occasion:bhai-dooj'
  | 'occasion:diwali'
  | 'occasion:holi'
  | 'occasion:eid'
  | 'occasion:christmas'
  | 'occasion:housewarming'
  | 'occasion:baby-shower'
  | 'occasion:graduation'
  | 'occasion:just-because'
  // 5. Shop by Recipient
  | 'recipient:her'
  | 'recipient:him'
  | 'recipient:anyone'
  // 6. Shop by Budget (INR)
  | 'budget:under-499'
  | 'budget:500-999'
  | 'budget:1000-1499'
  | 'budget:1500-2499'
  | 'budget:2500-4999'
  | 'budget:5000-plus'
  // 7–9. Direct Primary Links
  | 'shopping:wishlist'
  | 'account:profile'
  | 'shopping:orders'
  // Preserved Secondary: Traditional Gifting
  | 'traditional:her'
  | 'traditional:him'
  | 'traditional:festive'
  | 'traditional:wedding'
  | 'traditional:bridesmaid'
  | 'traditional:diwali'
  | 'traditional:rakhi'
  | 'traditional:housewarming'
  | 'traditional:ethnic-accessories'
  // Preserved Secondary: Corporate Gifting
  | 'corporate:hampers'
  | 'corporate:welcome-kits'
  | 'corporate:client-appreciation'
  | 'corporate:festive'
  | 'corporate:bulk-orders'
  | 'corporate:custom'
  | 'corporate:enquiry'
  // Preserved Secondary: Style Editions, Personalise & Account Extras
  | 'more:all-catalog'
  | 'more:modern-aesthetic'
  | 'more:luxury'
  | 'more:cute-coquette'
  | 'more:minimalist'
  | 'more:hobby-interest'
  | 'more:personalised'
  | 'more:personalise'
  | 'more:memories'
  | 'more:cards'
  | 'more:cart'
  | 'more:recently-viewed'
  | 'more:addresses'
  | 'more:auth'
  // Preserved Secondary: About NAZRANA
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
    occasion: false,
    recipient: false,
    budget: false,
    traditional: false,
    corporate: false,
    more: false,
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

  const collectionsSection: DrawerSection = {
    key: 'collections',
    title: 'Collections',
    icon: <LayoutGrid className="w-4 h-4 text-[#755B49]" aria-hidden="true" />,
    items: [
      { id: 'collections:all', label: 'All Collections' },
      { id: 'collections:the-outfit-affair', label: 'The Outfit Affair' },
      { id: 'collections:self-care-sundays', label: 'Self-Care Sundays' },
      { id: 'collections:shop-by-brand', label: 'Shop by Brand (Beauty)' },
      { id: 'collections:bestie-forever', label: 'Bestie Forever' },
      { id: 'collections:corporate-elegance', label: 'Corporate Elegance' },
      { id: 'collections:desi-traditions', label: 'Desi Traditions' },
      { id: 'collections:love-notes', label: 'Love Notes' },
      { id: 'collections:little-luxuries', label: 'Little Luxuries' },
    ],
  };

  const filterSections: DrawerSection[] = [
    {
      key: 'occasion',
      title: 'Shop by Occasion',
      icon: <CalendarHeart className="w-4 h-4 text-[#755B49]" aria-hidden="true" />,
      items: [
        { id: 'occasion:birthday', label: 'Birthday' },
        { id: 'occasion:anniversary', label: 'Anniversary' },
        { id: 'occasion:wedding', label: 'Wedding' },
        { id: 'occasion:engagement', label: 'Engagement' },
        { id: 'occasion:valentines-day', label: "Valentine's Day" },
        { id: 'occasion:raksha-bandhan', label: 'Raksha Bandhan' },
        { id: 'occasion:bhai-dooj', label: 'Bhai Dooj' },
        { id: 'occasion:diwali', label: 'Diwali' },
        { id: 'occasion:holi', label: 'Holi' },
        { id: 'occasion:eid', label: 'Eid' },
        { id: 'occasion:christmas', label: 'Christmas' },
        { id: 'occasion:housewarming', label: 'Housewarming' },
        { id: 'occasion:baby-shower', label: 'Baby Shower' },
        { id: 'occasion:graduation', label: 'Graduation' },
        { id: 'occasion:just-because', label: 'Just Because' },
      ],
    },
    {
      key: 'recipient',
      title: 'Shop by Recipient',
      icon: <Users className="w-4 h-4 text-[#755B49]" aria-hidden="true" />,
      items: [
        { id: 'recipient:her', label: 'Gift for Her' },
        { id: 'recipient:him', label: 'Gift for Him' },
        { id: 'recipient:anyone', label: 'Gift for Anyone' },
      ],
    },
    {
      key: 'budget',
      title: 'Shop by Budget',
      icon: <IndianRupee className="w-4 h-4 text-[#755B49]" aria-hidden="true" />,
      items: [
        { id: 'budget:under-499', label: 'Under ₹499' },
        { id: 'budget:500-999', label: '₹500 – ₹999' },
        { id: 'budget:1000-1499', label: '₹1,000 – ₹1,499' },
        { id: 'budget:1500-2499', label: '₹1,500 – ₹2,499' },
        { id: 'budget:2500-4999', label: '₹2,500 – ₹4,999' },
        { id: 'budget:5000-plus', label: '₹5,000 and above' },
      ],
    },
  ];

  const secondarySections: DrawerSection[] = [
    {
      key: 'traditional',
      title: 'Traditional Gifting',
      icon: <Sparkles className="w-4 h-4 text-[#755B49]" aria-hidden="true" />,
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
      key: 'more',
      title: 'Style Editions & Extras',
      icon: <ShoppingBag className="w-4 h-4 text-[#755B49]" aria-hidden="true" />,
      items: [
        { id: 'more:all-catalog', label: 'Browse Full Catalog' },
        { id: 'more:modern-aesthetic', label: 'Modern & Aesthetic' },
        { id: 'more:luxury', label: 'Luxury Hampers' },
        { id: 'more:cute-coquette', label: 'Cute & Coquette' },
        { id: 'more:minimalist', label: 'Minimalist Gifts' },
        { id: 'more:hobby-interest', label: 'Hobby & Interest' },
        { id: 'more:personalised', label: 'Personalised Gifts' },
        { id: 'more:personalise', label: 'Personalise Your Gift' },
        { id: 'more:memories', label: 'Add Your Memories' },
        { id: 'more:cards', label: 'Custom Greeting Cards' },
        { id: 'more:cart', label: 'My Cart', badge: cartCount },
        { id: 'more:recently-viewed', label: 'Recently Viewed', badge: recentlyViewedCount },
        { id: 'more:addresses', label: 'Saved Addresses' },
        { id: 'more:auth', label: isSignedIn ? 'Account & Sign Out' : 'Login / Sign Up' },
      ],
    },
    {
      key: 'about',
      title: 'About NAZRANA',
      icon: <Info className="w-4 h-4 text-[#755B49]" aria-hidden="true" />,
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

  const renderBadge = (id: DrawerNavActionId, count?: number) => {
    if (typeof count !== 'number' || count <= 0) return null;
    const isWishlist = id === 'shopping:wishlist';
    return (
      <span
        className={`min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-semibold tabular-nums flex items-center justify-center ${
          isWishlist ? 'bg-[#FF0000] text-white' : 'bg-[#E9DCCB] text-[#403027]'
        }`}
      >
        {count > 99 ? '99+' : count}
      </span>
    );
  };

  const renderPrimaryRow = (
    id: DrawerNavActionId,
    label: string,
    icon: React.ReactNode,
    badge?: number
  ) => {
    const isActive = activeItemId === id;
    return (
      <button
        type="button"
        onClick={() => handleItemClick(id)}
        aria-current={isActive ? 'page' : undefined}
        className={`w-full px-5 py-3 flex items-center justify-between gap-3 text-sm transition-colors text-left border-l-[3px] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#755B49] ${
          isActive
            ? 'bg-[#D9B7B0]/30 border-l-[#D9B7B0] text-[#403027] font-semibold'
            : 'border-l-transparent text-[#403027] font-medium hover:bg-[#E9DCCB]/45'
        }`}
      >
        <span className="flex items-center gap-3 min-w-0">
          {icon}
          <span className="truncate">{label}</span>
        </span>
        <span className="flex items-center gap-1.5 shrink-0">
          {renderBadge(id, badge)}
          <ChevronRight
            className={`w-3.5 h-3.5 ${isActive ? 'text-[#403027]' : 'text-[#B5A394]'}`}
            aria-hidden="true"
          />
        </span>
      </button>
    );
  };

  const renderCollapsibleSection = (section: DrawerSection) => {
    const isOpen = expanded[section.key];
    const hasActiveChild = section.items.some((item) => item.id === activeItemId);
    const panelId = `drawer-section-${section.key}`;

    return (
      <div key={section.key} className="border-t border-[#E9DCCB]">
        <button
          type="button"
          onClick={() => toggleSection(section.key)}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="w-full px-5 py-3.5 flex items-center justify-between gap-2 text-left transition-colors hover:bg-[#E9DCCB]/40 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#755B49]"
        >
          <span className="flex items-center gap-3 min-w-0">
            {section.icon}
            <span
              className={`text-sm truncate ${
                hasActiveChild ? 'text-[#403027] font-semibold' : 'text-[#403027] font-medium'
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

        {isOpen && (
          <ul id={panelId} className="pb-2">
            {section.items.map((item) => {
              const isActive = activeItemId === item.id;
              const isExtraIcon =
                item.id === 'more:cart' || item.id === 'more:recently-viewed';

              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleItemClick(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full pl-12 pr-4 py-2.5 flex items-center justify-between gap-3 text-[13.5px] transition-colors text-left border-l-[3px] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#755B49] ${
                      isActive
                        ? 'bg-[#D9B7B0]/30 border-l-[#D9B7B0] text-[#403027] font-semibold'
                        : 'border-l-transparent text-[#403027]/90 hover:bg-[#E9DCCB]/45 hover:text-[#403027]'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      {isExtraIcon && item.id === 'more:cart' && (
                        <ShoppingBag className="w-3.5 h-3.5 text-[#755B49] shrink-0" aria-hidden="true" />
                      )}
                      {isExtraIcon && item.id === 'more:recently-viewed' && (
                        <Clock className="w-3.5 h-3.5 text-[#755B49] shrink-0" aria-hidden="true" />
                      )}
                      <span className="truncate">{item.label}</span>
                    </span>

                    <span className="flex items-center gap-1.5 shrink-0">
                      {renderBadge(item.id, item.badge)}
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

        {/* Welcome Banner */}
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
          {/* 1. Home */}
          <div className="py-1">
            {renderPrimaryRow(
              'home',
              'Home',
              <Home className="w-4 h-4 text-[#755B49]" aria-hidden="true" />
            )}
          </div>

          {/* 2. Collections (Expandable — 6 Curated Collections + All Collections) */}
          {renderCollapsibleSection(collectionsSection)}

          {/* 3. Build Your Own Hamper */}
          <div className="border-t border-[#E9DCCB] py-1">
            {renderPrimaryRow(
              'build:hamper',
              'Build Your Own Hamper',
              <Gift className="w-4 h-4 text-[#755B49]" aria-hidden="true" />
            )}
          </div>

          {/* 4. Shop by Occasion · 5. Shop by Recipient · 6. Shop by Budget */}
          {filterSections.map((section) => renderCollapsibleSection(section))}

          {/* 7. Wishlist · 8. My Account · 9. My Orders */}
          <div className="border-t border-[#E9DCCB] py-1">
            {renderPrimaryRow(
              'shopping:wishlist',
              'Wishlist',
              <Heart
                className={`w-4 h-4 ${
                  wishlistCount > 0 ? 'text-[#FF0000] fill-[#FF0000]' : 'text-[#755B49]'
                }`}
                aria-hidden="true"
              />,
              wishlistCount
            )}
            {renderPrimaryRow(
              'account:profile',
              'My Account',
              <UserIcon className="w-4 h-4 text-[#755B49]" aria-hidden="true" />
            )}
            {renderPrimaryRow(
              'shopping:orders',
              'My Orders',
              <Package className="w-4 h-4 text-[#755B49]" aria-hidden="true" />
            )}
          </div>

          {/* Secondary Divider & Preserved Storefront Destinations */}
          <div className="border-t border-[#E9DCCB] bg-[#F3ECE2]/55 pt-3 pb-1 px-5">
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#755B49] font-semibold">
              More from NAZRANA
            </p>
          </div>
          {secondarySections.map((section) => renderCollapsibleSection(section))}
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
