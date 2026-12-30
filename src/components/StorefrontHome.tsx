import React, { useMemo, useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import {
  ArrowRight,
  Award,
  Check,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import {
  HAMPER_CATEGORIES,
  HERO_COLLAGE_IMAGES,
  PROMO_CODES,
  RECIPIENT_OPTIONS,
  STYLE_COLLECTIONS,
  STYLE_FILTER_OPTIONS,
  TESTIMONIALS,
} from '../data/catalog';
import {
  BOYS_INDIVIDUAL_PRODUCTS,
  BOYS_READY_MADE_HAMPERS,
  BOYS_TRADITIONAL_HAMPERS,
  GIRLS_INDIVIDUAL_PRODUCTS,
  GIRLS_READY_MADE_HAMPERS,
  IMG_BOYS_HERO,
  IMG_GIRLS_HERO,
} from '../data/boysGirlsCatalog';
import {
  BudgetFilter,
  formatINR,
  INR_BUDGET_OPTIONS,
  LOYALTY_SPEND_PER_POINT,
  LOYALTY_VALUE_PER_UNIT,
  matchesBudgetFilter,
} from '../lib/currency';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  GiftRecipient,
  GiftStyleTag,
  HamperCategory,
  HamperProduct,
  StyleCollectionId,
} from '../types/hamper';
import { NazranaLogo } from './NazranaLogo';
import { SafeImage } from './SafeImage';
import { WishlistHeartButton } from './WishlistHeartButton';

interface StorefrontHomeProps {
  products: HamperProduct[];
  wishlist: string[];
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: HamperProduct) => void;
  onSelectProduct: (product: HamperProduct) => void;
  onGoToBuilder: (presetStyle?: 'All' | 'Modern' | 'Traditional', recipient?: 'girl' | 'boy' | 'anyone') => void;
  onOpenStyleCollection: (collectionId: StyleCollectionId) => void;
  onOpenAudienceCollection: (audience: 'boys' | 'girls') => void;
  onApplyPromoFromBanner: (code: string) => void;
  externalFilter?: {
    recipient?: GiftRecipient | 'all';
    occasion?: string;
    budget?: BudgetFilter;
    resetAll?: boolean;
    scrollTarget?: 'catalog' | 'about' | 'top';
    token: number;
  } | null;
}

type CollectionTab = 'All' | 'Featured' | 'Best Seller' | 'New Arrival' | 'Personalized';
type SortOption = 'popular' | 'price-asc' | 'price-desc' | 'newest';

export const StorefrontHome: React.FC<StorefrontHomeProps> = ({
  products,
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onSelectProduct,
  onGoToBuilder,
  onOpenStyleCollection,
  onOpenAudienceCollection,
  onApplyPromoFromBanner,
  externalFilter,
}) => {
  const [bannerVisible, setBannerVisible] = useState(true);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<CollectionTab>('All');
  const [selectedCategory, setSelectedCategory] = useState<HamperCategory | 'All'>('All');
  const [selectedOccasion, setSelectedOccasion] = useState<string>('All');
  const [selectedRecipient, setSelectedRecipient] = useState<GiftRecipient | 'all'>('all');
  const [selectedStyle, setSelectedStyle] = useState<GiftStyleTag | 'All'>('All');
  const [budgetFilter, setBudgetFilter] = useState<BudgetFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (selectedCategory !== 'All') count += 1;
    if (budgetFilter !== 'all') count += 1;
    if (selectedRecipient !== 'all') count += 1;
    if (selectedStyle !== 'All') count += 1;
    if (selectedOccasion !== 'All') count += 1;
    if (inStockOnly) count += 1;
    return count;
  }, [
    selectedCategory,
    budgetFilter,
    selectedRecipient,
    selectedStyle,
    selectedOccasion,
    inStockOnly,
  ]);

  const resetAllFilters = () => {
    setSearchQuery('');
    setActiveTab('All');
    setSelectedCategory('All');
    setSelectedOccasion('All');
    setSelectedRecipient('all');
    setSelectedStyle('All');
    setBudgetFilter('all');
    setInStockOnly(false);
  };

  React.useEffect(() => {
    if (!mobileFiltersOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileFiltersOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileFiltersOpen]);

  React.useEffect(() => {
    if (!externalFilter) return;
    if (externalFilter.resetAll) {
      setSearchQuery('');
      setActiveTab('All');
      setSelectedCategory('All');
      setSelectedStyle('All');
      setBudgetFilter('all');
      setInStockOnly(false);
    }
    if (externalFilter.recipient !== undefined) {
      setSelectedRecipient(externalFilter.recipient);
    }
    if (externalFilter.occasion !== undefined) {
      setSelectedOccasion(externalFilter.occasion);
    }
    if (externalFilter.budget !== undefined) {
      setBudgetFilter(externalFilter.budget);
    }
    if (externalFilter.scrollTarget === 'catalog') {
      setTimeout(() => {
        document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else if (externalFilter.scrollTarget === 'about') {
      setTimeout(() => {
        document.getElementById('about-nazrana-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else if (externalFilter.scrollTarget === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [externalFilter]);

  const [corpCompany, setCorpCompany] = useState('');
  const [corpContact, setCorpContact] = useState('');
  const [corpEmail, setCorpEmail] = useState('');
  const [corpMobile, setCorpMobile] = useState('');
  const [corpQty, setCorpQty] = useState(25);
  const [corpBudget, setCorpBudget] = useState(2499);
  const [corpOccasion, setCorpOccasion] = useState('Client Appreciation');
  const [corpNotes, setCorpNotes] = useState('');
  const [corpBusy, setCorpBusy] = useState(false);
  const [corpDone, setCorpDone] = useState(false);
  const [corpError, setCorpError] = useState('');

  const [newsEmail, setNewsEmail] = useState('');
  const [newsBusy, setNewsBusy] = useState(false);
  const [newsDone, setNewsDone] = useState(false);
  const [newsError, setNewsError] = useState('');

  const occasions = useMemo(
    () => [
      'All',
      'Birthday',
      'Anniversary',
      'Wedding',
      'Engagement',
      'Valentine',
      'Festival',
      'Christmas',
      'Corporate',
      'Baby Shower',
      'Graduation',
      'Thank You',
      'Just Because',
    ],
    []
  );

  const matchesOccasion = (product: HamperProduct, occ: string): boolean => {
    if (occ === 'All') return true;
    if (product.occasions.includes(occ)) return true;
    if (occ === 'Engagement') {
      return product.occasions.includes('Wedding') || product.occasions.includes('Anniversary');
    }
    if (occ === 'Christmas') {
      return product.occasions.includes('Festival') || product.styleCollection === 'luxury';
    }
    if (occ === 'Graduation') {
      return product.occasions.includes('Birthday') || product.occasions.includes('Milestone');
    }
    if (occ === 'Just Because') {
      return (
        product.occasions.includes('Thank You') ||
        product.occasions.includes('Best Friend') ||
        product.styleCollection === 'cute-coquette' ||
        product.styleCollection === 'minimalist'
      );
    }
    return false;
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      if (activeTab !== 'All' && p.tag !== activeTab) return false;
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (!matchesOccasion(p, selectedOccasion)) return false;
      if (selectedRecipient !== 'all' && !p.recipient.includes(selectedRecipient)) return false;
      if (selectedStyle !== 'All' && !p.styleTags.includes(selectedStyle)) return false;
      if (inStockOnly && !p.inStock) return false;
      if (!matchesBudgetFilter(p.priceINR ?? p.price, budgetFilter)) return false;
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.category.toLowerCase().includes(q) &&
        !p.subtitle.toLowerCase().includes(q) &&
        !p.includes.some((inc) => inc.toLowerCase().includes(q))
      ) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'newest') return (a.tag === 'New Arrival' ? -1 : 1) - (b.tag === 'New Arrival' ? -1 : 1);
      // Keep modern international hampers first when viewing All Styles
      if (selectedStyle === 'All' && Boolean(a.isTraditional) !== Boolean(b.isTraditional)) {
        return a.isTraditional ? 1 : -1;
      }
      return b.popularity - a.popularity;
    });
  }, [
    products,
    searchQuery,
    activeTab,
    selectedCategory,
    selectedOccasion,
    selectedRecipient,
    selectedStyle,
    budgetFilter,
    sortBy,
    inStockOnly,
  ]);

  const handleCopyCode = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    onApplyPromoFromBanner(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  const handleCorporateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCorpBusy(true);
    setCorpError('');
    try {
      const path = 'corporateInquiries';
      await addDoc(collection(db, path), {
        companyName: corpCompany.trim().slice(0, 120),
        contactName: corpContact.trim().slice(0, 100),
        email: corpEmail.trim().slice(0, 160),
        mobile: corpMobile.trim().slice(0, 24),
        quantity: Number(corpQty) || 10,
        budgetPerHamper: Number(corpBudget) || 100,
        occasion: corpOccasion.trim().slice(0, 80),
        notes: corpNotes.trim().slice(0, 600),
        status: 'new',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setCorpDone(true);
      setCorpCompany('');
      setCorpContact('');
      setCorpEmail('');
      setCorpMobile('');
      setCorpNotes('');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, 'corporateInquiries');
      } catch (formatted) {
        setCorpError(
          formatted instanceof Error ? 'Unable to submit inquiry right now. Please try again.' : ''
        );
      }
    } finally {
      setCorpBusy(false);
    }
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail.trim()) return;
    setNewsBusy(true);
    setNewsError('');
    try {
      await addDoc(collection(db, 'newsletter'), {
        email: newsEmail.trim().slice(0, 160),
        createdAt: serverTimestamp(),
      });
      setNewsDone(true);
      setNewsEmail('');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, 'newsletter');
      } catch {
        setNewsError('Please enter a valid email address.');
      }
    } finally {
      setNewsBusy(false);
    }
  };

  const scrollToCatalog = () => {
    document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#F8F3EC]">
      {/* Slim Dismissible Announcement Strip <= 40px */}
      {bannerVisible && (
        <div className="bg-[#E9DCCB]/85 border-b border-[#D9C7B2] text-[#403027] text-xs px-4 h-9 flex items-center justify-between gap-4">
          <div className="max-w-[1200px] mx-auto w-full flex items-center justify-center gap-3 truncate">
            <span className="truncate">
              <span className="hidden sm:inline font-display italic text-[#755B49] mr-2">
                A Feeling, Beautifully Wrapped.
              </span>
              Seasonal Privilege: 15% off hampers over ₹1,000 with code{' '}
              <button
                type="button"
                onClick={() => handleCopyCode('NAZRANA15')}
                className="font-mono font-semibold underline underline-offset-2 text-[#755B49] hover:text-[#403027]"
              >
                NAZRANA15
              </button>
              {copiedCode === 'NAZRANA15' && ' (Applied to bag)'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Dismiss seasonal offer banner"
            className="text-[#755B49] hover:text-[#403027] shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 1. NAZRANA Soft-Luxury Hero */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 pb-14 lg:pt-12 lg:pb-16">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch bg-white border border-[#E9DCCB] rounded-2xl p-6 sm:p-8 lg:p-10">
          <div className="lg:col-span-5 flex flex-col justify-center py-2">
            <h1 className="sr-only">NAZRANA (नज़राना) — A Feeling, Beautifully Wrapped.</h1>
            <NazranaLogo variant="hero" showTagline className="mb-5" />
            <div className="w-12 h-px bg-[#D9B7B0] mb-5" aria-hidden="true" />
            <p className="text-[15px] text-[#755B49] leading-relaxed mb-8 max-w-md">
              Discover thoughtfully curated hampers, meaningful little treasures and beautiful gifts
              designed to make every occasion special.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={scrollToCatalog}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#403027] text-[#F8F3EC] text-sm font-medium rounded-lg hover:bg-[#564135] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Collections</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onGoToBuilder()}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#F8F3EC] border border-[#D9B7B0] text-[#403027] text-sm font-medium rounded-lg hover:bg-[#E9DCCB]/70 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Create Your Own Hamper</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-12 gap-3.5 items-stretch">
            <div className="col-span-12 sm:col-span-8 rounded-xl overflow-hidden bg-[#E9DCCB]/60 border border-[#E9DCCB] min-h-[260px]">
              <SafeImage
                src={HERO_COLLAGE_IMAGES.main}
                alt="NAZRANA cream linen gift hamper with satin ribbon, artisanal chocolates, scented candle, and soft blush roses"
                fallbackTitle="The NAZRANA Signature Hamper"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-12 sm:col-span-4 grid grid-cols-2 sm:grid-cols-1 gap-3.5">
              <div className="rounded-xl overflow-hidden bg-[#E9DCCB]/60 border border-[#E9DCCB] aspect-[4/3] sm:aspect-auto">
                <SafeImage
                  src={IMG_GIRLS_HERO}
                  alt="Curated gift hamper with pearl jewellery, perfume, macarons, and silk eye mask"
                  fallbackTitle="Curated Jewellery & Beauty"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden bg-[#E9DCCB]/60 border border-[#E9DCCB] aspect-[4/3] sm:aspect-auto">
                <SafeImage
                  src={IMG_BOYS_HERO}
                  alt="Thoughtfully wrapped gift box with watch, leather wallet, amber perfume, and coffee"
                  fallbackTitle="Curated Timepiece & Fragrance"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Clean 4-column Architectural Promise Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {[
            { label: 'Drag & Drop Studio', detail: 'Customize boxes, baskets & keepsake crates' },
            { label: 'Scheduled Delivery', detail: 'Choose exact date & 4-hour time slot' },
            { label: 'NAZRANA Loyalty', detail: `Earn 1 point per ₹${LOYALTY_SPEND_PER_POINT} toward future gifts` },
            { label: 'Bespoke Finish', detail: 'Handwritten wax-sealed calligraphy cards' },
          ].map((item) => (
            <div
              key={item.label}
              className="bg-white border border-[#E9DCCB] rounded-xl px-5 py-4"
            >
              <p className="text-sm font-semibold text-[#403027]">{item.label}</p>
              <p className="text-xs text-[#755B49] mt-1">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 1A. Complete Boys & Girls Collections — Equal Importance 2-Column Showcase */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#9C7A47] font-medium mb-1.5">
              Curated For Him &amp; For Her
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#1E1B18]">
              Shop Boys &amp; Girls Collections
            </h2>
          </div>
          <p className="text-xs text-[#6B625B] max-w-sm">
            Dedicated landing pages with equal variety—individual gifts, ready-made hampers, traditional festive edits, and INR pricing.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Boys Collection Card */}
          <button
            type="button"
            onClick={() => onOpenAudienceCollection('boys')}
            className="group text-left rounded-2xl overflow-hidden bg-[#1C1B19] border border-[#3B3630] flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
          >
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#282522]">
              <SafeImage
                src={IMG_BOYS_HERO}
                alt="Boys luxury gift hamper with watch, leather wallet, amber cologne, bracelet, coffee, and brass pen"
                fallbackTitle="Boys Collection"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#C9A45C] font-medium mb-1.5">
                  {BOYS_INDIVIDUAL_PRODUCTS.length} Products · {BOYS_READY_MADE_HAMPERS.length + BOYS_TRADITIONAL_HAMPERS.length} Hampers
                </p>
                <h3 className="font-display text-3xl text-[#FAF8F5] mb-2">
                  Boys Collection
                </h3>
                <p className="text-xs sm:text-sm text-[#E4DDD2]/85 leading-relaxed mb-4">
                  Jewellery &amp; watches, grooming &amp; beard care, bags &amp; lifestyle, tech gadgets, coffee &amp; treats, stationery &amp; gaming, personalised gifts, and Traditional Indian festive hampers for boys.
                </p>
              </div>
              <div className="pt-3 border-t border-[#FAF8F5]/15 flex items-center justify-between text-xs font-semibold text-[#DEC182]">
                <span>Explore Complete Boys Collection</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </button>

          {/* Girls Collection Card */}
          <button
            type="button"
            onClick={() => onOpenAudienceCollection('girls')}
            className="group text-left rounded-2xl overflow-hidden bg-white border border-[#E6DFD5] flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
          >
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#F2EDE6]">
              <SafeImage
                src={IMG_GIRLS_HERO}
                alt="Girls gift hamper with pearl necklace, Korean claw clip, rose lip gloss, botanical serum, macarons, and silk eye mask"
                fallbackTitle="Girls Collection"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#9C7A47] font-medium mb-1.5">
                  {GIRLS_INDIVIDUAL_PRODUCTS.length} Products · {GIRLS_READY_MADE_HAMPERS.length} Hampers
                </p>
                <h3 className="font-display text-3xl text-[#1E1B18] mb-2">
                  Girls Collection
                </h3>
                <p className="text-xs sm:text-sm text-[#6B625B] leading-relaxed mb-4">
                  Pearl &amp; Korean jewellery, hair accessories &amp; cute extras, beauty &amp; skincare, bags &amp; silk masks, stationery &amp; macarons, personalised keepsakes, and Traditional Indian festive hampers for girls.
                </p>
              </div>
              <div className="pt-3 border-t border-[#F2EDE6] flex items-center justify-between text-xs font-semibold text-[#1E1B18]">
                <span>Explore Complete Girls Collection</span>
                <ArrowRight className="w-4 h-4 text-[#9C7A47] transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* 1B. Explore by Style — 8 Dedicated Collection Cards */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#9C7A47] font-medium mb-1.5">
              Curated Aesthetics
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#1E1B18]">
              Explore by Style
            </h2>
          </div>
          <p className="text-xs text-[#6B625B] max-w-sm">
            Discover modern, luxury, minimalist, personalised, and dedicated Traditional Indian collections—each with its own curated page.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {STYLE_COLLECTIONS.map((col) => {
            const isTrad = Boolean(col.isTraditional);
            return (
              <button
                key={col.id}
                type="button"
                onClick={() => onOpenStyleCollection(col.id)}
                className={`group text-left rounded-xl overflow-hidden border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md flex flex-col ${
                  isTrad
                    ? 'bg-white border-[#C9A45C]/80 hover:border-[#4A1D24]'
                    : 'bg-white border-[#E6DFD5] hover:border-[#9C7A47]'
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F2EDE6]">
                  <SafeImage
                    src={col.cardImage}
                    alt={col.title}
                    fallbackTitle={col.shortTitle}
                    className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04] ${
                      col.imagePosition || 'object-center'
                    }`}
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <p
                      className={`text-[11px] uppercase tracking-[0.16em] font-medium mb-1 ${
                        isTrad ? 'text-[#8E692C]' : 'text-[#9C7A47]'
                      }`}
                    >
                      {isTrad ? 'Heritage Indian Edit' : col.accentLabel}
                    </p>
                    <h3 className="font-display text-lg sm:text-xl text-[#1E1B18] leading-snug group-hover:text-[#9C7A47] transition-colors">
                      {col.title}
                    </h3>
                    <p className="text-xs text-[#6B625B] mt-1 line-clamp-2">{col.tagline}</p>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-[#F2EDE6] flex items-center justify-between text-xs font-medium text-[#1E1B18]">
                    <span>View Collection</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#9C7A47] transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Curated Collections, Occasion & Budget Catalog */}
      <section id="catalog-section" className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#9C7A47] font-medium mb-1.5">
              Curated Collections
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#1E1B18]">
              Explore Gift Hampers
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F2EDE6] border border-[#E6DFD5] rounded-lg">
            {(['All', 'Featured', 'Best Seller', 'New Arrival', 'Personalized'] as CollectionTab[]).map(
              (tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    activeTab === tab
                      ? 'bg-white text-[#1E1B18] shadow-xs'
                      : 'text-[#6B625B] hover:text-[#1E1B18]'
                  }`}
                >
                  {tab === 'All' ? 'All Hampers' : `${tab}s`.replace('Personalizeds', 'Personalized')}
                </button>
              )
            )}
          </div>
        </div>

        {/* Compact Top Toolbar: Search, Mobile Filter Trigger, Sort */}
        <div className="bg-white border border-[#E9DCCB] rounded-xl p-3 mb-6 flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 text-[#755B49] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search hampers, chocolates, candles, silk..."
              aria-label="Search gift hampers"
              className="w-full pl-10 pr-3 py-2 text-sm bg-[#F8F3EC] border border-[#E9DCCB] rounded-lg text-[#403027] placeholder:text-[#755B49]/70 focus:outline-none focus:border-[#755B49]"
            />
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium bg-[#F8F3EC] border border-[#E9DCCB] rounded-lg text-[#403027] hover:bg-[#E9DCCB]/60 transition-colors whitespace-nowrap"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#755B49]" aria-hidden="true" />
              <span>Filters</span>
              {activeFilterCount > 0 && (
                <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-[#403027] text-[#F8F3EC] text-[11px] font-semibold tabular-nums flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <span className="hidden lg:inline text-xs text-[#755B49] whitespace-nowrap pr-1 tabular-nums">
              {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'hamper' : 'hampers'}
            </span>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort products"
              className="flex-1 sm:flex-none px-3 py-2 text-sm bg-[#F8F3EC] border border-[#E9DCCB] rounded-lg text-[#403027] focus:outline-none focus:border-[#755B49]"
            >
              <option value="popular">Sort: Popularity</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="newest">Newest Arrivals</option>
            </select>
          </div>
        </div>

        {/* Left Sidebar Filter + Product Grid */}
        <div className="flex flex-col lg:flex-row items-start gap-6 lg:gap-7">
          {/* Desktop Sticky Left Sidebar */}
          <aside
            aria-label="Filter gift hampers"
            className="hidden lg:block w-[272px] shrink-0 lg:sticky lg:top-20 max-h-[calc(100vh-6rem)] overflow-y-auto overscroll-contain bg-white border border-[#E9DCCB] rounded-2xl p-5 space-y-5"
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E9DCCB]">
              <h3 className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#403027]">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#755B49]" aria-hidden="true" />
                <span>Filters</span>
                {activeFilterCount > 0 && (
                  <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#403027] text-[#F8F3EC] text-[10px] font-semibold tabular-nums flex items-center justify-center">
                    {activeFilterCount}
                  </span>
                )}
              </h3>
              {(activeFilterCount > 0 || searchQuery.trim() !== '') && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="text-xs font-medium text-[#755B49] hover:text-[#403027] underline underline-offset-2 transition-colors"
                >
                  Clear all
                </button>
              )}
            </div>

            {/* Category */}
            <div className="space-y-1.5">
              <label
                htmlFor="sidebar-category"
                className="block text-xs font-semibold text-[#403027]"
              >
                Category
              </label>
              <select
                id="sidebar-category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value as HamperCategory | 'All')}
                className="w-full px-3 py-2 text-sm bg-[#F8F3EC] border border-[#E9DCCB] rounded-lg text-[#403027] focus:outline-none focus:border-[#755B49]"
              >
                <option value="All">All 12 Categories</option>
                {HAMPER_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Budget */}
            <div className="space-y-1.5">
              <label
                htmlFor="sidebar-budget"
                className="block text-xs font-semibold text-[#403027]"
              >
                Budget
              </label>
              <select
                id="sidebar-budget"
                value={budgetFilter}
                onChange={(e) => setBudgetFilter(e.target.value as BudgetFilter)}
                className="w-full px-3 py-2 text-sm bg-[#F8F3EC] border border-[#E9DCCB] rounded-lg text-[#403027] focus:outline-none focus:border-[#755B49]"
              >
                {INR_BUDGET_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* 1. Recipient */}
            <div className="pt-4 border-t border-[#E9DCCB] space-y-2.5">
              <p className="text-xs font-semibold text-[#403027]">1. Recipient</p>
              <div className="flex flex-wrap gap-1.5">
                {RECIPIENT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedRecipient(opt.id)}
                    className={`px-2.5 py-1.5 text-xs rounded-md transition-colors whitespace-nowrap ${
                      selectedRecipient === opt.id
                        ? 'bg-[#403027] text-[#F8F3EC] font-medium'
                        : 'bg-[#F8F3EC] text-[#755B49] border border-[#E9DCCB] hover:bg-[#E9DCCB]/60 hover:text-[#403027]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Style */}
            <div className="pt-4 border-t border-[#E9DCCB] space-y-2.5">
              <p className="text-xs font-semibold text-[#403027]">2. Style</p>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedStyle('All')}
                  className={`px-2.5 py-1.5 text-xs rounded-md transition-colors whitespace-nowrap ${
                    selectedStyle === 'All'
                      ? 'bg-[#755B49] text-[#F8F3EC] font-medium'
                      : 'bg-[#F8F3EC] text-[#755B49] border border-[#E9DCCB] hover:bg-[#E9DCCB]/60 hover:text-[#403027]'
                  }`}
                >
                  All Styles
                </button>
                {STYLE_FILTER_OPTIONS.map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setSelectedStyle(st)}
                    className={`px-2.5 py-1.5 text-xs rounded-md transition-colors whitespace-nowrap ${
                      selectedStyle === st
                        ? st === 'Traditional'
                          ? 'bg-[#4A1D24] text-[#FBF7F0] font-medium'
                          : 'bg-[#755B49] text-[#F8F3EC] font-medium'
                        : 'bg-[#F8F3EC] text-[#755B49] border border-[#E9DCCB] hover:bg-[#E9DCCB]/60 hover:text-[#403027]'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Occasion */}
            <div className="pt-4 border-t border-[#E9DCCB] space-y-2.5">
              <p className="text-xs font-semibold text-[#403027]">Occasion</p>
              <div className="flex flex-wrap gap-1.5">
                {occasions.map((occ) => (
                  <button
                    key={occ}
                    type="button"
                    onClick={() => setSelectedOccasion(occ)}
                    className={`px-2.5 py-1.5 text-xs rounded-md transition-colors whitespace-nowrap ${
                      selectedOccasion === occ
                        ? 'bg-[#403027] text-[#F8F3EC] font-medium'
                        : 'bg-[#F8F3EC] text-[#755B49] border border-[#E9DCCB] hover:bg-[#E9DCCB]/60 hover:text-[#403027]'
                    }`}
                  >
                    {occ}
                  </button>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="pt-4 border-t border-[#E9DCCB]">
              <label className="inline-flex items-center gap-2.5 text-xs font-medium text-[#403027] cursor-pointer">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="accent-[#755B49] rounded"
                />
                <span>In stock only</span>
              </label>
            </div>
          </aside>

          {/* Mobile / Tablet Slide-out Filter Drawer */}
          <div
            className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
              mobileFiltersOpen
                ? 'pointer-events-auto opacity-100'
                : 'pointer-events-none opacity-0'
            }`}
            aria-hidden={!mobileFiltersOpen}
          >
            <div
              onClick={() => setMobileFiltersOpen(false)}
              className="absolute inset-0 bg-[#1E1B18]/45 backdrop-blur-[1px]"
            />
            <aside
              role="dialog"
              aria-modal="true"
              aria-label="Filter hampers"
              className={`relative h-full w-[86vw] max-w-[340px] bg-[#F8F3EC] text-[#403027] border-r border-[#E9DCCB] shadow-2xl flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                mobileFiltersOpen ? 'translate-x-0' : '-translate-x-full'
              }`}
            >
              <div className="shrink-0 bg-white border-b border-[#E9DCCB] px-5 py-4 flex items-center justify-between">
                <h3 className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#403027]">
                  <SlidersHorizontal className="w-4 h-4 text-[#755B49]" aria-hidden="true" />
                  <span>Filters</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="p-1.5 rounded-full hover:bg-[#E9DCCB]/70 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto overscroll-contain p-5 space-y-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="mobile-category"
                    className="block text-xs font-semibold text-[#403027]"
                  >
                    Category
                  </label>
                  <select
                    id="mobile-category"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value as HamperCategory | 'All')}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#E9DCCB] rounded-lg text-[#403027] focus:outline-none focus:border-[#755B49]"
                  >
                    <option value="All">All 12 Categories</option>
                    {HAMPER_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="mobile-budget"
                    className="block text-xs font-semibold text-[#403027]"
                  >
                    Budget
                  </label>
                  <select
                    id="mobile-budget"
                    value={budgetFilter}
                    onChange={(e) => setBudgetFilter(e.target.value as BudgetFilter)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#E9DCCB] rounded-lg text-[#403027] focus:outline-none focus:border-[#755B49]"
                  >
                    {INR_BUDGET_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="pt-4 border-t border-[#E9DCCB] space-y-2.5">
                  <p className="text-xs font-semibold text-[#403027]">1. Recipient</p>
                  <div className="flex flex-wrap gap-1.5">
                    {RECIPIENT_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedRecipient(opt.id)}
                        className={`px-3 py-1.5 text-xs rounded-md transition-colors whitespace-nowrap ${
                          selectedRecipient === opt.id
                            ? 'bg-[#403027] text-[#F8F3EC] font-medium'
                            : 'bg-white text-[#755B49] border border-[#E9DCCB]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E9DCCB] space-y-2.5">
                  <p className="text-xs font-semibold text-[#403027]">2. Style</p>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => setSelectedStyle('All')}
                      className={`px-3 py-1.5 text-xs rounded-md transition-colors whitespace-nowrap ${
                        selectedStyle === 'All'
                          ? 'bg-[#755B49] text-[#F8F3EC] font-medium'
                          : 'bg-white text-[#755B49] border border-[#E9DCCB]'
                      }`}
                    >
                      All Styles
                    </button>
                    {STYLE_FILTER_OPTIONS.map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setSelectedStyle(st)}
                        className={`px-3 py-1.5 text-xs rounded-md transition-colors whitespace-nowrap ${
                          selectedStyle === st
                            ? st === 'Traditional'
                              ? 'bg-[#4A1D24] text-[#FBF7F0] font-medium'
                              : 'bg-[#755B49] text-[#F8F3EC] font-medium'
                            : 'bg-white text-[#755B49] border border-[#E9DCCB]'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E9DCCB] space-y-2.5">
                  <p className="text-xs font-semibold text-[#403027]">Occasion</p>
                  <div className="flex flex-wrap gap-1.5">
                    {occasions.map((occ) => (
                      <button
                        key={occ}
                        type="button"
                        onClick={() => setSelectedOccasion(occ)}
                        className={`px-3 py-1.5 text-xs rounded-md transition-colors whitespace-nowrap ${
                          selectedOccasion === occ
                            ? 'bg-[#403027] text-[#F8F3EC] font-medium'
                            : 'bg-white text-[#755B49] border border-[#E9DCCB]'
                        }`}
                      >
                        {occ}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E9DCCB]">
                  <label className="inline-flex items-center gap-2.5 text-xs font-medium text-[#403027] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={inStockOnly}
                      onChange={(e) => setInStockOnly(e.target.checked)}
                      className="accent-[#755B49] rounded"
                    />
                    <span>In stock only</span>
                  </label>
                </div>
              </div>

              <div className="shrink-0 bg-white border-t border-[#E9DCCB] p-4 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="px-4 py-2.5 text-xs font-medium border border-[#E9DCCB] rounded-lg text-[#755B49] hover:text-[#403027]"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="flex-1 py-2.5 bg-[#403027] text-[#F8F3EC] text-xs font-medium rounded-lg hover:bg-[#5A4437] transition-colors tabular-nums"
                >
                  Show {filteredProducts.length}{' '}
                  {filteredProducts.length === 1 ? 'Hamper' : 'Hampers'}
                </button>
              </div>
            </aside>
          </div>

          {/* Right Product Grid Area */}
          <div className="flex-1 min-w-0 w-full">
            {selectedStyle === 'Traditional' && (
              <div className="mb-6 rounded-xl bg-[#4A1D24] text-[#FBF7F0] border border-[#B38A47]/60 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#DEC182] font-medium">
                    Dedicated Heritage Experience
                  </p>
                  <p className="text-sm text-[#FBF7F0]/95 mt-0.5">
                    Explore Diwali, Rakhi, Wedding, Bridesmaid, Haldi &amp; Mehendi, and Housewarming subcollections in our Traditional Indian storefront.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenStyleCollection('traditional-indian')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#C9A45C] text-[#2A1417] text-xs font-semibold rounded-lg hover:bg-[#DEC182] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Open Heritage Collection</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {filteredProducts.length === 0 ? (
              <div className="bg-white border border-[#E6DFD5] rounded-xl p-12 text-center">
                <p className="font-display text-2xl text-[#1E1B18] mb-2">
                  No hampers match those filters
                </p>
                <p className="text-sm text-[#6B625B] mb-5">
                  Reset your filters or design a bespoke box in our interactive studio.
                </p>
                <div className="flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="px-4 py-2 text-xs font-medium border border-[#E6DFD5] rounded-lg hover:bg-[#F2EDE6]"
                  >
                    Clear Filters
                  </button>
                  <button
                    type="button"
                    onClick={() => onGoToBuilder()}
                    className="px-4 py-2 text-xs font-medium bg-[#1E1B18] text-[#FAF8F5] rounded-lg hover:bg-[#35302B]"
                  >
                    Build Custom Hamper
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => {
                  const wished = wishlist.includes(product.id);
                  return (
                <article
                  key={product.id}
                  className="group bg-white border border-[#E6DFD5] rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="relative aspect-[4/3] bg-[#F2EDE6] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="w-full h-full block text-left"
                      aria-label={`View details for ${product.name}`}
                    >
                      <SafeImage
                        src={product.image}
                        alt={product.name}
                        fallbackTitle={product.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </button>

                    <div className="absolute top-3 right-3 z-10">
                      <WishlistHeartButton
                        active={wished}
                        onToggle={() => onToggleWishlist(product.id)}
                        productName={product.name}
                        size="md"
                      />
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-[#6B625B] mb-1.5">
                        {product.category}
                        {product.tag && (
                          <>
                            <span aria-hidden="true"> · </span>
                            <span className="text-[#9C7A47] font-medium">{product.tag}</span>
                          </>
                        )}
                      </p>
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="text-left block w-full"
                      >
                        <h3 className="font-display text-2xl text-[#1E1B18] leading-snug mb-1 group-hover:text-[#9C7A47] transition-colors">
                          {product.name}
                        </h3>
                      </button>
                      <p className="text-xs text-[#6B625B] mb-4 line-clamp-2">{product.subtitle}</p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#F2EDE6]">
                      <span className="text-base font-semibold text-[#403027] tabular-nums">
                        {formatINR(product.priceINR ?? product.price)}
                      </span>
                      <button
                        type="button"
                        disabled={!product.inStock}
                        onClick={() => onAddToCart(product)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#1E1B18] text-[#FAF8F5] rounded-lg hover:bg-[#35302B] disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>{product.inStock ? 'Add to Bag' : 'Sold Out'}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. Personalized Atelier & Corporate Concierge */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-16">
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-[#F7EFEF] border border-[#E7D8D8] rounded-2xl p-8">
              <p className="text-xs uppercase tracking-[0.2em] text-[#9C7A47] font-medium mb-2">
                Personalized Atelier
              </p>
              <h2 className="font-display text-3xl text-[#1E1B18] mb-3">
                Build Your Own Bespoke Hamper
              </h2>
              <p className="text-sm text-[#574E47] leading-relaxed mb-5">
                Drag and drop artisanal chocolates, botanical serums, candles, florals, and
                monogrammed keepsakes into your choice of linen box, woven basket, or walnut crate.
              </p>
              <button
                type="button"
                onClick={() => onGoToBuilder()}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1E1B18] text-[#FAF8F5] text-xs font-medium rounded-lg hover:bg-[#35302B] transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Open Drag-and-Drop Builder</span>
              </button>
            </div>

            <div className="bg-white border border-[#E6DFD5] rounded-2xl p-7 flex-1">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs uppercase tracking-[0.18em] text-[#9C7A47] font-medium">
                  Member Privileges &amp; Offers
                </p>
                <Award className="w-4 h-4 text-[#9C7A47]" />
              </div>
              <h3 className="font-display text-2xl text-[#403027] mb-3">
                NAZRANA Rewards &amp; Active Codes
              </h3>
              <p className="text-xs text-[#755B49] mb-4 leading-relaxed">
                Receive 100 welcome points ({formatINR(LOYALTY_VALUE_PER_UNIT)} credit) on registration
                and earn 1 point per ₹{LOYALTY_SPEND_PER_POINT} spent across Silver, Gold, and
                Platinum tiers.
              </p>
              <div className="space-y-2">
                {Object.entries(PROMO_CODES).map(([code, details]) => (
                  <div
                    key={code}
                    className="flex items-center justify-between px-3.5 py-2.5 bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg"
                  >
                    <div>
                      <span className="font-mono text-xs font-semibold text-[#1E1B18]">{code}</span>
                      <span className="text-xs text-[#6B625B] ml-2">{details.label}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyCode(code)}
                      className="text-xs font-medium text-[#9C7A47] hover:text-[#1E1B18] whitespace-nowrap"
                    >
                      {copiedCode === code ? 'Applied' : 'Apply'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#E6DFD5] rounded-2xl p-8">
            <p className="text-xs uppercase tracking-[0.2em] text-[#9C7A47] font-medium mb-2">
              Corporate &amp; Event Concierge
            </p>
            <h2 className="font-display text-3xl text-[#1E1B18] mb-2">
              Bespoke Branded Hampers at Scale
            </h2>
            <p className="text-sm text-[#6B625B] mb-6">
              From client onboarding suites to executive seasonal boxes—request custom foil
              branding, volume pricing, and multi-address dispatch.
            </p>

            {corpDone ? (
              <div className="bg-[#FAF8F5] border border-[#9C7A47] rounded-xl p-6 text-center">
                <Check className="w-7 h-7 text-[#9C7A47] mx-auto mb-2" />
                <h3 className="font-display text-2xl text-[#1E1B18] mb-1">
                  Corporate Inquiry Received
                </h3>
                <p className="text-sm text-[#6B625B] mb-4">
                  Our gifting concierge has logged your request and will reply with a tailored
                  proposal within 1 business day.
                </p>
                <button
                  type="button"
                  onClick={() => setCorpDone(false)}
                  className="px-4 py-2 text-xs font-medium bg-[#1E1B18] text-[#FAF8F5] rounded-lg"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleCorporateSubmit} className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="corp-company" className="block text-xs font-medium mb-1">
                    Company Name
                  </label>
                  <input
                    id="corp-company"
                    required
                    maxLength={120}
                    value={corpCompany}
                    onChange={(e) => setCorpCompany(e.target.value)}
                    placeholder="Atelier North Inc."
                    className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg focus:outline-none focus:border-[#9C7A47]"
                  />
                </div>
                <div>
                  <label htmlFor="corp-contact" className="block text-xs font-medium mb-1">
                    Contact Name
                  </label>
                  <input
                    id="corp-contact"
                    required
                    maxLength={100}
                    value={corpContact}
                    onChange={(e) => setCorpContact(e.target.value)}
                    placeholder="Claire Vance"
                    className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg focus:outline-none focus:border-[#9C7A47]"
                  />
                </div>
                <div>
                  <label htmlFor="corp-email" className="block text-xs font-medium mb-1">
                    Work Email
                  </label>
                  <input
                    id="corp-email"
                    type="email"
                    required
                    maxLength={160}
                    value={corpEmail}
                    onChange={(e) => setCorpEmail(e.target.value)}
                    placeholder="claire@ateliernorth.com"
                    className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg focus:outline-none focus:border-[#9C7A47]"
                  />
                </div>
                <div>
                  <label htmlFor="corp-mobile" className="block text-xs font-medium mb-1">
                    Phone Number
                  </label>
                  <input
                    id="corp-mobile"
                    type="tel"
                    required
                    maxLength={24}
                    value={corpMobile}
                    onChange={(e) => setCorpMobile(e.target.value)}
                    placeholder="+1 (555) 890-1234"
                    className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg focus:outline-none focus:border-[#9C7A47]"
                  />
                </div>
                <div>
                  <label htmlFor="corp-qty" className="block text-xs font-medium mb-1">
                    Estimated Quantity
                  </label>
                  <input
                    id="corp-qty"
                    type="number"
                    min={1}
                    max={10000}
                    required
                    value={corpQty}
                    onChange={(e) => setCorpQty(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg tabular-nums focus:outline-none focus:border-[#9C7A47]"
                  />
                </div>
                <div>
                  <label htmlFor="corp-budget" className="block text-xs font-medium mb-1">
                    Budget per Hamper (₹)
                  </label>
                  <input
                    id="corp-budget"
                    type="number"
                    min={100}
                    max={100000}
                    required
                    value={corpBudget}
                    onChange={(e) => setCorpBudget(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm bg-[#F8F3EC] border border-[#E9DCCB] rounded-lg tabular-nums focus:outline-none focus:border-[#755B49]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="corp-occasion" className="block text-xs font-medium mb-1">
                    Occasion &amp; Branding Notes
                  </label>
                  <input
                    id="corp-occasion"
                    required
                    maxLength={80}
                    value={corpOccasion}
                    onChange={(e) => setCorpOccasion(e.target.value)}
                    placeholder="Holiday Gifting / Client Welcome"
                    className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg mb-3 focus:outline-none focus:border-[#9C7A47]"
                  />
                  <textarea
                    rows={2}
                    maxLength={600}
                    value={corpNotes}
                    onChange={(e) => setCorpNotes(e.target.value)}
                    placeholder="Share target delivery date, custom logo ribbon needs, or dietary preferences..."
                    className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg focus:outline-none focus:border-[#9C7A47]"
                  />
                </div>
                {corpError && (
                  <p className="sm:col-span-2 text-xs text-[#8E3B46]">{corpError}</p>
                )}
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={corpBusy}
                    className="px-6 py-2.5 bg-[#1E1B18] text-[#FAF8F5] text-sm font-medium rounded-lg hover:bg-[#35302B] disabled:opacity-50 transition-colors"
                  >
                    {corpBusy ? 'Submitting Request...' : 'Request Corporate Quote'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 3B. About NAZRANA */}
      <section id="about-nazrana-section" className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-white border border-[#E9DCCB] rounded-2xl px-6 py-12 sm:px-12 sm:py-16 text-center">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#755B49] font-medium mb-4">
            About Us
          </p>
          <NazranaLogo variant="footer" align="center" className="mb-6" />
          <div className="w-16 h-px bg-[#D9B7B0] mx-auto mb-8" aria-hidden="true" />
          <div className="max-w-2xl mx-auto space-y-5 text-[15px] sm:text-base text-[#755B49] leading-relaxed">
            <p>
              At NAZRANA, we believe that gifting is more than exchanging presents. It is about
              expressing emotions, celebrating relationships and creating memories that stay with
              us.
            </p>
            <p>
              Every hamper is thoughtfully curated, every detail is carefully considered, and every
              little element is designed to make someone feel special.
            </p>
            <p>
              From everyday surprises to unforgettable celebrations, we bring together beautiful
              gifts and meaningful experiences.
            </p>
            <p>
              Because sometimes, the most beautiful way to say something is through a gift.
            </p>
            <p className="font-display italic text-xl sm:text-2xl text-[#403027] pt-3">
              NAZRANA – A Feeling, Beautifully Wrapped.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Testimonials & Newsletter */}
      <section className="border-t border-[#E9DCCB] bg-white py-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <p className="text-xs uppercase tracking-[0.2em] text-[#755B49] font-medium mb-1.5">
              Client Stories
            </p>
            <h2 className="font-display text-3xl text-[#403027]">
              Trusted for Life&apos;s Celebrations
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-14">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.displayName}
                className="bg-[#F8F3EC] border border-[#E9DCCB] rounded-xl p-6 flex flex-col justify-between"
              >
                <p className="text-sm text-[#403027] leading-relaxed mb-5">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="text-xs text-[#755B49] pt-3 border-t border-[#E9DCCB]">
                  <p className="font-semibold text-[#403027]">{t.displayName}</p>
                  <p>
                    {t.role} <span aria-hidden="true">·</span> {t.occasion}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>

          <div className="bg-[#E9DCCB]/65 border border-[#D9C7B2] rounded-2xl p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-lg">
              <p className="font-display italic text-sm text-[#755B49] mb-1">
                A Feeling, Beautifully Wrapped.
              </p>
              <h3 className="font-display text-2xl sm:text-3xl text-[#403027] mb-1">
                Receive Seasonal Previews &amp; Member Invitations
              </h3>
              <p className="text-sm text-[#755B49]">
                Early access to limited-run hampers and private gifting offers.
              </p>
            </div>

            {newsDone ? (
              <p className="text-sm font-medium text-[#403027] bg-white px-5 py-3 rounded-lg border border-[#E9DCCB]">
                Thank you for subscribing to NAZRANA — A Feeling, Beautifully Wrapped.
              </p>
            ) : (
              <form
                onSubmit={handleNewsletterSubmit}
                className="flex flex-wrap sm:flex-nowrap gap-2.5 w-full md:w-auto"
              >
                <input
                  type="email"
                  required
                  maxLength={160}
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Newsletter email address"
                  className="flex-1 sm:w-64 px-4 py-2.5 text-sm bg-white border border-[#DFD6C7] rounded-lg focus:outline-none focus:border-[#9C7A47]"
                />
                <button
                  type="submit"
                  disabled={newsBusy}
                  className="px-5 py-2.5 bg-[#1E1B18] text-[#FAF8F5] text-sm font-medium rounded-lg hover:bg-[#35302B] disabled:opacity-50 whitespace-nowrap shrink-0"
                >
                  {newsBusy ? 'Joining...' : 'Subscribe'}
                </button>
              </form>
            )}
            {newsError && <p className="text-xs text-[#8E3B46]">{newsError}</p>}
          </div>
        </div>
      </section>
    </div>
  );
};
