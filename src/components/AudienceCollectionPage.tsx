import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Package,
  Plus,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import {
  BOYS_CATEGORY_META,
  BOYS_INDIVIDUAL_PRODUCTS,
  BOYS_READY_MADE_HAMPERS,
  BOYS_TRADITIONAL_HAMPERS,
  BOYS_TRADITIONAL_SUBCOLLECTIONS,
  GIRLS_CATEGORY_META,
  GIRLS_INDIVIDUAL_PRODUCTS,
  GIRLS_READY_MADE_HAMPERS,
  IMG_BOYS_HERO,
  IMG_BOYS_TRADITIONAL,
  IMG_GIRLS_HERO,
} from '../data/boysGirlsCatalog';
import { formatINR } from '../lib/currency';
import {
  AudienceProductItem,
  AudienceSectionId,
  BoysTraditionalSubcollection,
  HamperProduct,
} from '../types/hamper';
import { SafeImage } from './SafeImage';
import { WishlistHeartButton } from './WishlistHeartButton';

interface AudienceCollectionPageProps {
  audience: 'boys' | 'girls';
  products: HamperProduct[];
  wishlist: string[];
  onBack: () => void;
  onSwitchAudience: (audience: 'boys' | 'girls') => void;
  onToggleWishlist: (productId: string) => void;
  onAddHamperToCart: (product: HamperProduct) => void;
  onAddIndividualToCart: (item: AudienceProductItem) => void;
  onSelectProduct: (product: HamperProduct) => void;
  onCustomizeHamperInBuilder: (hamper: HamperProduct) => void;
  onAddItemToBuilder: (item: AudienceProductItem) => void;
  onOpenBuilderForAudience: (audience: 'boy' | 'girl', style?: 'All' | 'Modern' | 'Traditional') => void;
}

type HamperBudget = 'all' | 'under-2000' | '2000-3000' | '3000-4000' | '4000-plus';
type ProductBudget = 'all' | 'under-400' | '400-800' | '800-1500' | '1500-plus';
type SortMode = 'popular' | 'price-asc' | 'price-desc';

export const AudienceCollectionPage: React.FC<AudienceCollectionPageProps> = ({
  audience,
  products,
  wishlist,
  onBack,
  onSwitchAudience,
  onToggleWishlist,
  onAddHamperToCart,
  onAddIndividualToCart,
  onSelectProduct,
  onCustomizeHamperInBuilder,
  onAddItemToBuilder,
  onOpenBuilderForAudience,
}) => {
  const isBoys = audience === 'boys';

  const categories = isBoys ? BOYS_CATEGORY_META : GIRLS_CATEGORY_META;
  const allIndividualItems = isBoys ? BOYS_INDIVIDUAL_PRODUCTS : GIRLS_INDIVIDUAL_PRODUCTS;

  // Apply live admin overrides from `products` prop if present
  const overrideMap = useMemo(() => {
    const map = new Map<string, HamperProduct>();
    products.forEach((p) => map.set(p.id, p));
    return map;
  }, [products]);

  const modernHampers = useMemo(() => {
    const list = isBoys
      ? BOYS_READY_MADE_HAMPERS
      : GIRLS_READY_MADE_HAMPERS.filter((h) => !h.isTraditional);
    return list.map((h) => overrideMap.get(h.id) || h);
  }, [isBoys, overrideMap]);

  const traditionalHampers = useMemo(() => {
    const list = isBoys
      ? BOYS_TRADITIONAL_HAMPERS
      : GIRLS_READY_MADE_HAMPERS.filter((h) => h.isTraditional);
    return list.map((h) => overrideMap.get(h.id) || h);
  }, [isBoys, overrideMap]);

  const traditionalIndividualItems = useMemo(
    () => allIndividualItems.filter((item) => item.isTraditional),
    [allIndividualItems]
  );

  // Ready-made hamper filters
  const [hamperSearch, setHamperSearch] = useState('');
  const [hamperBudget, setHamperBudget] = useState<HamperBudget>('all');
  const [hamperSort, setHamperSort] = useState<SortMode>('popular');

  // Traditional Boys subcollection filter
  const [tradSubFilter, setTradSubFilter] = useState<BoysTraditionalSubcollection | 'All'>('All');

  // Individual product filters
  const [activeSection, setActiveSection] = useState<AudienceSectionId | 'all'>('all');
  const [productSearch, setProductSearch] = useState('');
  const [productBudget, setProductBudget] = useState<ProductBudget>('all');
  const [productSort, setProductSort] = useState<SortMode>('popular');

  useEffect(() => {
    setHamperSearch('');
    setHamperBudget('all');
    setHamperSort('popular');
    setTradSubFilter('All');
    setActiveSection('all');
    setProductSearch('');
    setProductBudget('all');
    setProductSort('popular');
  }, [audience]);

  const filteredModernHampers = useMemo(() => {
    const q = hamperSearch.trim().toLowerCase();
    const list = modernHampers.filter((h) => {
      const inr = h.priceINR ?? h.price;
      if (hamperBudget === 'under-2000' && inr >= 2000) return false;
      if (hamperBudget === '2000-3000' && (inr < 2000 || inr > 3000)) return false;
      if (hamperBudget === '3000-4000' && (inr <= 3000 || inr > 4000)) return false;
      if (hamperBudget === '4000-plus' && inr <= 4000) return false;
      if (
        q &&
        !h.name.toLowerCase().includes(q) &&
        !h.subtitle.toLowerCase().includes(q) &&
        !h.includes.some((inc) => inc.toLowerCase().includes(q))
      ) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      const ai = a.priceINR ?? a.price;
      const bi = b.priceINR ?? b.price;
      if (hamperSort === 'price-asc') return ai - bi;
      if (hamperSort === 'price-desc') return bi - ai;
      return b.popularity - a.popularity;
    });
  }, [modernHampers, hamperSearch, hamperBudget, hamperSort]);

  const filteredTraditionalHampers = useMemo(() => {
    if (!isBoys || tradSubFilter === 'All') return traditionalHampers;
    return traditionalHampers.filter((h) => h.traditionalBoysSubcollection === tradSubFilter);
  }, [isBoys, traditionalHampers, tradSubFilter]);

  const filteredProducts = useMemo(() => {
    const q = productSearch.trim().toLowerCase();
    const list = allIndividualItems.filter((item) => {
      if (activeSection !== 'all' && item.sectionId !== activeSection) return false;
      if (productBudget === 'under-400' && item.priceINR >= 400) return false;
      if (productBudget === '400-800' && (item.priceINR < 400 || item.priceINR > 800)) return false;
      if (productBudget === '800-1500' && (item.priceINR <= 800 || item.priceINR > 1500)) return false;
      if (productBudget === '1500-plus' && item.priceINR <= 1500) return false;
      if (
        q &&
        !item.name.toLowerCase().includes(q) &&
        !item.sectionTitle.toLowerCase().includes(q) &&
        !item.description.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (productSort === 'price-asc') return a.priceINR - b.priceINR;
      if (productSort === 'price-desc') return b.priceINR - a.priceINR;
      return a.id.localeCompare(b.id);
    });
  }, [allIndividualItems, activeSection, productSearch, productBudget, productSort]);

  const sectionCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    allIndividualItems.forEach((item) => {
      counts[item.sectionId] = (counts[item.sectionId] || 0) + 1;
    });
    return counts;
  }, [allIndividualItems]);

  const jumpToCatalogWithSection = (sectionId: AudienceSectionId) => {
    setActiveSection(sectionId);
    document.getElementById('individual-products-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#FAF8F5] text-[#1E1B18] min-h-screen">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 pb-16">
        {/* Top Breadcrumb + Equal Peer Collection Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#6B625B] hover:text-[#1E1B18] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>

          <div className="flex items-center gap-2 p-1 bg-[#F2EDE6] border border-[#E6DFD5] rounded-lg">
            <button
              type="button"
              onClick={() => onSwitchAudience('boys')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                isBoys
                  ? 'bg-[#1E1B18] text-[#FAF8F5]'
                  : 'text-[#6B625B] hover:text-[#1E1B18]'
              }`}
            >
              Boys Collection ({BOYS_INDIVIDUAL_PRODUCTS.length}+)
            </button>
            <button
              type="button"
              onClick={() => onSwitchAudience('girls')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                !isBoys
                  ? 'bg-[#1E1B18] text-[#FAF8F5]'
                  : 'text-[#6B625B] hover:text-[#1E1B18]'
              }`}
            >
              Girls Collection ({GIRLS_INDIVIDUAL_PRODUCTS.length}+)
            </button>
          </div>
        </div>

        {/* Dedicated Editorial Hero Banner */}
        {isBoys ? (
          <section className="grid lg:grid-cols-12 overflow-hidden rounded-2xl bg-[#1C1B19] border border-[#3B3630] mb-12">
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#C9A45C] font-medium mb-3">
                Dedicated Boys Gifting Atelier
              </p>
              <h1 className="font-display text-4xl sm:text-5xl text-[#FAF8F5] leading-[1.08] mb-4 [text-wrap:balance]">
                Boys Collection: Modern, Grooming, Tech &amp; Heritage
              </h1>
              <p className="text-sm sm:text-[15px] text-[#E4DDD2]/85 leading-relaxed mb-6 max-w-lg">
                {BOYS_INDIVIDUAL_PRODUCTS.length} individual gifts across 7 contemporary categories
                plus Traditional Indian gifting, alongside {modernHampers.length} ready-made modern
                hampers and {traditionalHampers.length} festive boys collections—priced transparently
                in INR.
              </p>
              <div className="grid grid-cols-3 gap-4 mb-7 pt-4 border-t border-[#FAF8F5]/15 max-w-md">
                <div>
                  <p className="font-display text-2xl text-[#FAF8F5] tabular-nums">
                    {BOYS_INDIVIDUAL_PRODUCTS.length}
                  </p>
                  <p className="text-[11px] text-[#C9A45C]">Individual Gifts</p>
                </div>
                <div>
                  <p className="font-display text-2xl text-[#FAF8F5] tabular-nums">
                    {modernHampers.length + traditionalHampers.length}
                  </p>
                  <p className="text-[11px] text-[#C9A45C]">Ready Hampers</p>
                </div>
                <div>
                  <p className="font-display text-2xl text-[#FAF8F5] tabular-nums">8</p>
                  <p className="text-[11px] text-[#C9A45C]">Full Categories</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById('ready-made-hampers-section')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C9A45C] text-[#1C1B19] text-xs sm:text-sm font-semibold rounded-lg hover:bg-[#DEC182] transition-colors whitespace-nowrap"
                >
                  <span>Shop {modernHampers.length + traditionalHampers.length} Hampers</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenBuilderForAudience('boy', 'All')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#C9A45C]/60 text-[#FAF8F5] text-xs sm:text-sm font-medium rounded-lg hover:bg-[#FAF8F5]/10 transition-colors whitespace-nowrap"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Build Custom Boy Hamper</span>
                </button>
              </div>
            </div>
            <div className="lg:col-span-6 min-h-[260px] lg:min-h-[380px] bg-[#282522]">
              <SafeImage
                src={IMG_BOYS_HERO}
                alt="Luxury Boys gift hamper featuring silver watch, black leather wallet, amber cologne, beaded bracelet, coffee tin, and brass pen"
                fallbackTitle="Boys Collection"
                className="w-full h-full object-cover"
              />
            </div>
          </section>
        ) : (
          <section className="grid lg:grid-cols-12 overflow-hidden rounded-2xl bg-[#FFFFFF] border border-[#E6DFD5] mb-12">
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#9C7A47] font-medium mb-3">
                Dedicated Girls Gifting Atelier
              </p>
              <h1 className="font-display text-4xl sm:text-5xl text-[#1E1B18] leading-[1.08] mb-4 [text-wrap:balance]">
                Girls Collection: Korean, Beauty, Stationery &amp; Heritage
              </h1>
              <p className="text-sm sm:text-[15px] text-[#6B625B] leading-relaxed mb-6 max-w-lg">
                {GIRLS_INDIVIDUAL_PRODUCTS.length} curated individual gifts spanning pearl &amp;
                Korean jewellery, hair accessories, skincare, fashion, stationery, personalised
                keepsakes, and Traditional Indian edits—plus {modernHampers.length + traditionalHampers.length}{' '}
                ready-made hampers priced in INR.
              </p>
              <div className="grid grid-cols-3 gap-4 mb-7 pt-4 border-t border-[#E6DFD5] max-w-md">
                <div>
                  <p className="font-display text-2xl text-[#1E1B18] tabular-nums">
                    {GIRLS_INDIVIDUAL_PRODUCTS.length}
                  </p>
                  <p className="text-[11px] text-[#9C7A47]">Individual Gifts</p>
                </div>
                <div>
                  <p className="font-display text-2xl text-[#1E1B18] tabular-nums">
                    {modernHampers.length + traditionalHampers.length}
                  </p>
                  <p className="text-[11px] text-[#9C7A47]">Ready Hampers</p>
                </div>
                <div>
                  <p className="font-display text-2xl text-[#1E1B18] tabular-nums">7</p>
                  <p className="text-[11px] text-[#9C7A47]">Full Categories</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById('ready-made-hampers-section')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1E1B18] text-[#FAF8F5] text-xs sm:text-sm font-medium rounded-lg hover:bg-[#35302B] transition-colors whitespace-nowrap"
                >
                  <span>Shop {modernHampers.length + traditionalHampers.length} Hampers</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenBuilderForAudience('girl', 'All')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#F7EFEF] border border-[#E7D8D8] text-[#1E1B18] text-xs sm:text-sm font-medium rounded-lg hover:bg-[#EFE2E2] transition-colors whitespace-nowrap"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Build Custom Girl Hamper</span>
                </button>
              </div>
            </div>
            <div className="lg:col-span-6 min-h-[260px] lg:min-h-[380px] bg-[#F2EDE6]">
              <SafeImage
                src={IMG_GIRLS_HERO}
                alt="Curated Girls gift hamper featuring freshwater pearl necklace, Korean tortoise claw clip, rose lip gloss, botanical serum, macarons, and silk sleep mask"
                fallbackTitle="Girls Collection"
                className="w-full h-full object-cover"
              />
            </div>
          </section>
        )}

        {/* Section 1: Dedicated Category Banners Grid */}
        <section className="mb-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#9C7A47] font-medium mb-1">
                Explore Every Category
              </p>
              <h2 className="font-display text-3xl text-[#1E1B18]">
                {isBoys ? 'Boys Categories (A–G & Traditional)' : 'Girls Categories (A–F & Traditional)'}
              </h2>
            </div>
            <p className="text-xs text-[#6B625B] max-w-sm">
              Select any category below to jump straight to its complete product listing and INR pricing.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => jumpToCatalogWithSection(cat.id)}
                className={`group text-left rounded-xl overflow-hidden border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md flex flex-col ${
                  cat.isTraditional
                    ? isBoys
                      ? 'bg-[#1C2530] border-[#B38A47]/70 text-[#FBF7F0]'
                      : 'bg-[#4A1D24] border-[#C9A45C]/70 text-[#FBF7F0]'
                    : 'bg-white border-[#E6DFD5] text-[#1E1B18] hover:border-[#9C7A47]'
                }`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#F2EDE6]">
                  <SafeImage
                    src={cat.image}
                    alt={cat.title}
                    fallbackTitle={cat.shortTitle}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <p
                      className={`text-[11px] uppercase tracking-[0.16em] font-medium mb-1 ${
                        cat.isTraditional ? 'text-[#DEC182]' : 'text-[#9C7A47]'
                      }`}
                    >
                      {cat.isTraditional ? 'Heritage Edit' : `Category ${cat.code}`}
                      <span aria-hidden="true"> · </span>
                      {sectionCounts[cat.id] || 0} items
                    </p>
                    <h3 className="font-display text-lg leading-snug">{cat.shortTitle}</h3>
                    <p
                      className={`text-xs mt-1 line-clamp-2 ${
                        cat.isTraditional ? 'text-[#EDE3D4]/80' : 'text-[#6B625B]'
                      }`}
                    >
                      {cat.tagline}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Section 2: Ready-Made Hamper Collections */}
        <section id="ready-made-hampers-section" className="mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#9C7A47] font-medium mb-1">
                Curated Combinations
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-[#1E1B18]">
                {isBoys
                  ? `${modernHampers.length} Boys Ready-Made Hamper Collections`
                  : `${modernHampers.length} Girls Ready-Made Hamper Collections`}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#6B625B] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={hamperSearch}
                  onChange={(e) => setHamperSearch(e.target.value)}
                  placeholder={`Search ${isBoys ? 'boys' : 'girls'} hampers...`}
                  aria-label="Search ready-made hampers"
                  className="pl-8 pr-3 py-1.5 text-xs bg-white border border-[#E6DFD5] rounded-lg w-48 focus:outline-none focus:border-[#9C7A47]"
                />
              </div>

              <select
                value={hamperBudget}
                onChange={(e) => setHamperBudget(e.target.value as HamperBudget)}
                aria-label="Filter hampers by budget in INR"
                className="px-3 py-1.5 text-xs bg-white border border-[#E6DFD5] rounded-lg focus:outline-none focus:border-[#9C7A47]"
              >
                <option value="all">All INR Budgets</option>
                <option value="under-2000">Under ₹2,000</option>
                <option value="2000-3000">₹2,000 – ₹3,000</option>
                <option value="3000-4000">₹3,000 – ₹4,000</option>
                <option value="4000-plus">Luxury ₹4,000+</option>
              </select>

              <select
                value={hamperSort}
                onChange={(e) => setHamperSort(e.target.value as SortMode)}
                aria-label="Sort hampers"
                className="px-3 py-1.5 text-xs bg-white border border-[#E6DFD5] rounded-lg focus:outline-none focus:border-[#9C7A47]"
              >
                <option value="popular">Popular First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {filteredModernHampers.length === 0 ? (
            <div className="bg-white border border-[#E6DFD5] rounded-xl p-10 text-center">
              <p className="font-display text-2xl mb-2">No hampers match those filters</p>
              <button
                type="button"
                onClick={() => {
                  setHamperSearch('');
                  setHamperBudget('all');
                }}
                className="mt-2 px-4 py-2 text-xs font-medium border border-[#E6DFD5] rounded-lg hover:bg-[#F2EDE6]"
              >
                Reset Hamper Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredModernHampers.map((hamper) => {
                const wished = wishlist.includes(hamper.id);
                const inr = hamper.priceINR ?? hamper.price;
                return (
                  <article
                    key={hamper.id}
                    className="group bg-white border border-[#E6DFD5] rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div className="relative aspect-[4/3] bg-[#F2EDE6] overflow-hidden">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(hamper)}
                        className="w-full h-full block"
                        aria-label={`View details for ${hamper.name}`}
                      >
                        <SafeImage
                          src={hamper.image}
                          alt={hamper.name}
                          fallbackTitle={hamper.name}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                        />
                      </button>
                      <div className="absolute top-2.5 right-2.5 z-10">
                        <WishlistHeartButton
                          active={wished}
                          onToggle={() => onToggleWishlist(hamper.id)}
                          productName={hamper.name}
                          size="sm"
                        />
                      </div>
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-[11px] text-[#9C7A47] font-medium mb-1">
                          {hamper.includes.length} items included
                          {hamper.tag && (
                            <>
                              <span aria-hidden="true"> · </span>
                              <span className="text-[#1E1B18]">{hamper.tag}</span>
                            </>
                          )}
                        </p>
                        <button
                          type="button"
                          onClick={() => onSelectProduct(hamper)}
                          className="text-left block w-full"
                        >
                          <h3 className="font-display text-xl text-[#1E1B18] leading-snug mb-1 group-hover:text-[#9C7A47] transition-colors">
                            {hamper.name}
                          </h3>
                        </button>
                        <p className="text-[11px] text-[#6B625B] mb-2.5 line-clamp-2">
                          {hamper.subtitle}
                        </p>
                        <ul className="space-y-0.5 mb-3 text-[11px] text-[#554D46]">
                          {hamper.includes.slice(0, 3).map((inc) => (
                            <li key={inc} className="truncate">
                              · {inc}
                            </li>
                          ))}
                          {hamper.includes.length > 3 && (
                            <li className="text-[#9C7A47] font-medium">
                              + {hamper.includes.length - 3} more inside
                            </li>
                          )}
                        </ul>
                      </div>

                      <div className="pt-3 border-t border-[#F2EDE6] space-y-2">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-base font-semibold text-[#403027] tabular-nums">
                            {formatINR(inr)}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-1.5">
                          <button
                            type="button"
                            onClick={() => onAddHamperToCart(hamper)}
                            className="inline-flex items-center justify-center gap-1 px-2.5 py-2 text-[11px] font-medium bg-[#1E1B18] text-[#FAF8F5] rounded-lg hover:bg-[#35302B] transition-colors whitespace-nowrap"
                          >
                            <ShoppingBag className="w-3 h-3" />
                            <span>Add</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onCustomizeHamperInBuilder(hamper)}
                            className="inline-flex items-center justify-center gap-1 px-2.5 py-2 text-[11px] font-medium bg-[#FAF8F5] border border-[#E6DFD5] text-[#1E1B18] rounded-lg hover:border-[#9C7A47] transition-colors whitespace-nowrap"
                          >
                            <Sparkles className="w-3 h-3 text-[#9C7A47]" />
                            <span>Customise</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Section 3: Dedicated Traditional Gifting (Boys & Girls both get rich heritage sections!) */}
        <section
          className={`rounded-2xl p-6 sm:p-10 mb-16 border ${
            isBoys
              ? 'bg-[#18222D] text-[#FAF8F5] border-[#B38A47]/60'
              : 'bg-[#4A1D24] text-[#FBF7F0] border-[#C9A45C]/60'
          }`}
        >
          <div className="grid lg:grid-cols-12 gap-8 items-center mb-8">
            <div className="lg:col-span-7">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#DEC182] font-medium mb-2">
                {isBoys ? 'Heritage Indian Edit for Boys' : 'Heritage Indian Edit for Girls'}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl mb-3">
                {isBoys ? 'Traditional Hampers for Boys' : 'Traditional Hampers for Girls'}
              </h2>
              <p className="text-sm text-[#EDE3D4]/85 leading-relaxed max-w-xl mb-5">
                {isBoys
                  ? 'Featuring Rudraksha bracelets, antique brass kadas, ethnic stoles, pocket squares, cufflinks, crystal attar bottles, dry fruits, mithai, festive diyas, and brocade gift boxes across 6 dedicated occasions.'
                  : 'Celebrating timeless Indian elegance with Kundan chokers, pearl chandbalis, oxidised jhumkas, silk potli bags, mehendi cones, rose attar, festive bangles, and brass lotus diyas.'}
              </p>
              <button
                type="button"
                onClick={() => onOpenBuilderForAudience(isBoys ? 'boy' : 'girl', 'Traditional')}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C9A45C] text-[#1C1B19] text-xs font-semibold rounded-lg hover:bg-[#DEC182] transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Build Custom Traditional {isBoys ? 'Boy' : 'Girl'} Hamper</span>
              </button>
            </div>
            <div className="lg:col-span-5 aspect-[4/3] rounded-xl overflow-hidden border border-[#C9A45C]/40 bg-black/20">
              <SafeImage
                src={isBoys ? IMG_BOYS_TRADITIONAL : '/src/assets/images/trad_jewellery_jhumka_1797658189746.jpg'}
                alt={isBoys ? 'Traditional Indian men festive hamper with Rudraksha bracelet, attar, cufflinks, pocket square, brass diya, and mithai' : 'Traditional Indian jewellery hamper for girls'}
                fallbackTitle="Traditional Collection"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {isBoys && (
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <button
                type="button"
                onClick={() => setTradSubFilter('All')}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                  tradSubFilter === 'All'
                    ? 'bg-[#C9A45C] text-[#18222D] border-[#C9A45C]'
                    : 'bg-white/5 text-[#EDE3D4] border-[#C9A45C]/40 hover:bg-white/10'
                }`}
              >
                All 6 Occasions
              </button>
              {BOYS_TRADITIONAL_SUBCOLLECTIONS.map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setTradSubFilter(sub)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                    tradSubFilter === sub
                      ? 'bg-[#C9A45C] text-[#18222D] border-[#C9A45C]'
                      : 'bg-white/5 text-[#EDE3D4] border-[#C9A45C]/40 hover:bg-white/10'
                  }`}
                >
                  {sub}
                </button>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
            {filteredTraditionalHampers.map((hamper) => {
              const inr = hamper.priceINR ?? hamper.price;
              const wished = wishlist.includes(hamper.id);
              return (
                <article
                  key={hamper.id}
                  className="group bg-[#FAF8F5] text-[#1E1B18] border border-[#C9A45C]/50 rounded-xl overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[16/10] bg-[#EFE5D4] overflow-hidden">
                    <SafeImage
                      src={hamper.image}
                      alt={hamper.name}
                      fallbackTitle={hamper.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="absolute top-2.5 right-2.5 z-10">
                      <WishlistHeartButton
                        active={wished}
                        onToggle={() => onToggleWishlist(hamper.id)}
                        productName={hamper.name}
                        size="sm"
                      />
                    </div>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#8E692C] font-medium mb-1">
                        {hamper.traditionalBoysSubcollection || hamper.traditionalSubcollection || hamper.hamperTheme}
                        <span aria-hidden="true"> · </span>
                        {hamper.includes.length} items
                      </p>
                      <h3 className="font-display text-xl leading-snug mb-1">{hamper.name}</h3>
                      <p className="text-xs text-[#6B625B] mb-3 line-clamp-2">{hamper.subtitle}</p>
                    </div>
                    <div className="pt-3 border-t border-[#E6DFD5] flex items-center justify-between gap-2">
                      <div>
                        <span className="text-base font-semibold tabular-nums block">
                          {formatINR(inr)}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onCustomizeHamperInBuilder(hamper)}
                          className="px-2.5 py-2 text-[11px] font-medium border border-[#D8C39E] rounded-lg hover:bg-[#F2EDE6]"
                        >
                          Customise
                        </button>
                        <button
                          type="button"
                          onClick={() => onAddHamperToCart(hamper)}
                          className="px-3 py-2 text-[11px] font-medium bg-[#1E1B18] text-[#FAF8F5] rounded-lg hover:bg-[#35302B]"
                        >
                          Add to Bag
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Individual traditional craft quick-strip */}
          <div className="pt-6 border-t border-[#C9A45C]/30 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-[#EDE3D4]/85">
              Includes <strong className="text-[#DEC182]">{traditionalIndividualItems.length}</strong> individual traditional {isBoys ? 'boys' : 'girls'} gifts available individually or inside custom hampers.
            </p>
            <button
              type="button"
              onClick={() => jumpToCatalogWithSection('traditional-gifting')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DEC182] hover:underline"
            >
              <span>Browse All Individual Traditional Items</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        {/* Section 4: Complete Individual Product Catalogue */}
        <section id="individual-products-section">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#9C7A47] font-medium mb-1">
                Complete Individual Catalogue
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-[#1E1B18]">
                Shop {allIndividualItems.length} Individual {isBoys ? 'Boys' : 'Girls'} Products
              </h2>
            </div>
            <p className="text-xs text-[#6B625B] max-w-sm">
              Buy any item standalone or tap <strong>+ Builder</strong> to drop it into your custom hamper box.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <button
              type="button"
              onClick={() => setActiveSection('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                activeSection === 'all'
                  ? 'bg-[#1E1B18] text-[#FAF8F5] border-[#1E1B18]'
                  : 'bg-white text-[#6B625B] border-[#E6DFD5] hover:text-[#1E1B18]'
              }`}
            >
              All ({allIndividualItems.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveSection(cat.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                  activeSection === cat.id
                    ? cat.isTraditional
                      ? isBoys
                        ? 'bg-[#18222D] text-[#FAF8F5] border-[#18222D]'
                        : 'bg-[#4A1D24] text-[#FAF8F5] border-[#4A1D24]'
                      : 'bg-[#1E1B18] text-[#FAF8F5] border-[#1E1B18]'
                    : 'bg-white text-[#6B625B] border-[#E6DFD5] hover:text-[#1E1B18]'
                }`}
              >
                {cat.code}. {cat.shortTitle} ({sectionCounts[cat.id] || 0})
              </button>
            ))}
          </div>

          {/* Search & Budget Controls */}
          <div className="bg-white border border-[#E6DFD5] rounded-xl p-3.5 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#6B625B] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={productSearch}
                onChange={(e) => setProductSearch(e.target.value)}
                placeholder={
                  isBoys
                    ? 'Search chains, watches, beard oil, cables, coffee, lamps...'
                    : 'Search pearls, claw clips, lip gloss, serums, mugs, jhumkas...'
                }
                aria-label="Search individual products"
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg focus:outline-none focus:border-[#9C7A47]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs text-[#6B625B]">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#9C7A47]" />
              </span>
              <select
                value={productBudget}
                onChange={(e) => setProductBudget(e.target.value as ProductBudget)}
                aria-label="Filter individual products by budget"
                className="px-3 py-1.5 text-xs bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg focus:outline-none focus:border-[#9C7A47]"
              >
                <option value="all">All Budgets (INR)</option>
                <option value="under-400">Under ₹400</option>
                <option value="400-800">₹400 – ₹800</option>
                <option value="800-1500">₹800 – ₹1,500</option>
                <option value="1500-plus">₹1,500+</option>
              </select>

              <select
                value={productSort}
                onChange={(e) => setProductSort(e.target.value as SortMode)}
                aria-label="Sort individual products"
                className="px-3 py-1.5 text-xs bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg focus:outline-none focus:border-[#9C7A47]"
              >
                <option value="popular">Default Order</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          <p className="text-xs text-[#6B625B] mb-4 tabular-nums">
            Showing {filteredProducts.length} of {allIndividualItems.length} products
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredProducts.map((item) => {
              const wished = wishlist.includes(item.id);
              return (
                <div
                  key={item.id}
                  className="relative bg-white border border-[#E6DFD5] rounded-xl p-4 flex flex-col justify-between hover:border-[#CBBBA4] transition-colors"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2 min-w-0 pt-1">
                        <span
                          className="w-3 h-3 rounded-full shrink-0 border border-black/10"
                          style={{ backgroundColor: item.toneHex }}
                        />
                        <span className="text-[11px] text-[#6B625B] truncate">
                          {item.sectionTitle}
                        </span>
                      </div>
                      <WishlistHeartButton
                        active={wished}
                        onToggle={() => onToggleWishlist(item.id)}
                        productName={item.name}
                        size="sm"
                        className="shrink-0"
                      />
                    </div>
                    {item.isTraditional && (
                      <span className="inline-block text-[10px] font-medium text-[#8E692C] mb-1">
                        Traditional
                      </span>
                    )}
                    <h3 className="text-sm font-semibold text-[#1E1B18] leading-snug mb-1">
                      {item.name}
                    </h3>
                    <p className="text-[11px] text-[#9C7A47] font-medium mb-1">{item.unitLabel}</p>
                  <p className="text-xs text-[#6B625B] line-clamp-2 mb-3">{item.description}</p>
                </div>

                <div className="pt-3 border-t border-[#F2EDE6] flex items-center justify-between gap-2">
                  <div>
                    <span className="text-sm font-semibold text-[#403027] tabular-nums block">
                      {formatINR(item.priceINR)}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onAddItemToBuilder(item)}
                      title={`Add ${item.name} to Custom Hamper Builder`}
                      className="inline-flex items-center gap-1 px-2 py-1.5 text-[11px] font-medium bg-[#FAF8F5] border border-[#DFD6C7] text-[#1E1B18] rounded-lg hover:border-[#9C7A47] transition-colors whitespace-nowrap"
                    >
                      <Plus className="w-3 h-3 text-[#9C7A47]" />
                      <span>Builder</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onAddIndividualToCart(item)}
                      aria-label={`Add ${item.name} to bag`}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-medium bg-[#1E1B18] text-[#FAF8F5] rounded-lg hover:bg-[#35302B] transition-colors whitespace-nowrap"
                    >
                      <Package className="w-3 h-3" />
                      <span>Bag</span>
                    </button>
                  </div>
                </div>
              </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
