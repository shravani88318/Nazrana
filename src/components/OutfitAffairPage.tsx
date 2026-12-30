import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  ShoppingBag,
  SlidersHorizontal,
} from 'lucide-react';
import { CURATED_COLLECTIONS } from '../data/curatedCollections';
import {
  OUTFIT_AFFAIR_META,
  OUTFIT_AFFAIR_PRODUCTS,
  OUTFIT_FILTERS,
  OUTFIT_SECTIONS,
} from '../data/outfitAffairCatalog';
import {
  BudgetFilter,
  formatINR,
  INR_BUDGET_OPTIONS,
  matchesBudgetFilter,
} from '../lib/currency';
import {
  CuratedCollectionSlug,
  OutfitFilterTag,
  OutfitHamperProduct,
  OutfitSectionKey,
} from '../types/hamper';
import { HamperVisual } from './HamperVisual';
import { SafeImage } from './SafeImage';
import { WishlistHeartButton } from './WishlistHeartButton';

type OutfitSortOption = 'featured' | 'popular' | 'price-asc' | 'price-desc' | 'newest';

interface OutfitAffairPageProps {
  products?: OutfitHamperProduct[];
  wishlist: string[];
  onBackToCollections: () => void;
  onSelectCollection: (slug: CuratedCollectionSlug) => void;
  onToggleWishlist: (productId: string) => void;
  onOpenProduct: (product: OutfitHamperProduct) => void;
  onQuickAddToCart: (product: OutfitHamperProduct) => void;
}

export const OutfitAffairPage: React.FC<OutfitAffairPageProps> = ({
  products = OUTFIT_AFFAIR_PRODUCTS,
  wishlist,
  onBackToCollections,
  onSelectCollection,
  onToggleWishlist,
  onOpenProduct,
  onQuickAddToCart,
}) => {
  const [activeFilter, setActiveFilter] = useState<OutfitFilterTag | 'All'>('All');
  const [budgetFilter, setBudgetFilter] = useState<BudgetFilter>('all');
  const [sortBy, setSortBy] = useState<OutfitSortOption>('featured');
  const [activeJump, setActiveJump] = useState<OutfitSectionKey>('featured');

  const isFilteredView = activeFilter !== 'All' || budgetFilter !== 'all' || sortBy !== 'featured';

  const sortProducts = (list: OutfitHamperProduct[]) => {
    const arr = [...list];
    switch (sortBy) {
      case 'price-asc':
        arr.sort((a, b) => (a.priceINR ?? a.price) - (b.priceINR ?? b.price));
        break;
      case 'price-desc':
        arr.sort((a, b) => (b.priceINR ?? b.price) - (a.priceINR ?? a.price));
        break;
      case 'popular':
        arr.sort((a, b) => b.popularity - a.popularity);
        break;
      case 'newest':
        arr.sort((a, b) => {
          const an = a.tag === 'New Arrival' ? 1 : 0;
          const bn = b.tag === 'New Arrival' ? 1 : 0;
          if (bn !== an) return bn - an;
          return b.popularity - a.popularity;
        });
        break;
      case 'featured':
      default:
        break;
    }
    return arr;
  };

  const filteredList = useMemo(() => {
    const matched = products.filter((p) => {
      if (activeFilter !== 'All' && !p.filterTags.includes(activeFilter)) return false;
      const price = p.priceINR ?? p.price;
      if (!matchesBudgetFilter(price, budgetFilter)) return false;
      return true;
    });
    return sortProducts(matched);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [products, activeFilter, budgetFilter, sortBy]);

  const scrollToShelf = (key: OutfitSectionKey) => {
    setActiveJump(key);
    const el = document.getElementById(`oa-shelf-${key}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const resetFilters = () => {
    setActiveFilter('All');
    setBudgetFilter('all');
    setSortBy('featured');
  };

  const renderCard = (product: OutfitHamperProduct) => {
    const priceINR = product.priceINR ?? product.price;
    const mrp = product.originalPriceINR;
    const discountPct =
      mrp && mrp > priceINR ? Math.round(((mrp - priceINR) / mrp) * 100) : 0;
    const isWishlisted = wishlist.includes(product.id);

    return (
      <article
        key={product.id}
        className="group flex flex-col bg-[#FFFDF9] border border-[#E9DCCB] rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D9B7B0] hover:shadow-[0_14px_32px_-16px_rgba(64,48,39,0.22)]"
      >
        {/* 4:3 Product Image + Wishlist Heart */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE8DD]">
          <button
            type="button"
            onClick={() => onOpenProduct(product)}
            aria-label={`View ${product.name}`}
            className="w-full h-full block focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#755B49]"
          >
            <HamperVisual
              product={product}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          </button>

          <div className="absolute top-3 right-3 z-10">
            <WishlistHeartButton
              active={isWishlisted}
              onToggle={() => onToggleWishlist(product.id)}
              productName={product.name}
              size="md"
            />
          </div>
        </div>

        {/* Clean Unboxed Metadata */}
        <div className="flex-1 flex flex-col p-5 space-y-3">
          <div className="space-y-1.5">
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#755B49] truncate">
              {product.audienceTag}
              {product.tag ? ` · ${product.tag}` : ''}
              {product.hasClothing ? ' · Sizes XS–XXL' : ''}
            </p>

            <h3 className="font-display text-[22px] leading-snug text-[#403027]">
              <button
                type="button"
                onClick={() => onOpenProduct(product)}
                className="text-left hover:text-[#755B49] transition-colors"
              >
                {product.name}
              </button>
            </h3>

            <p className="text-xs text-[#755B49] leading-relaxed line-clamp-2">
              {product.highlightLine}
            </p>
          </div>

          {/* Subtle Color Swatch Preview Dots */}
          {product.hasClothing && product.colors && product.colors.length > 0 && (
            <div className="flex items-center gap-2 pt-0.5" aria-label="Available colours">
              <div className="flex items-center gap-1.5">
                {product.colors.slice(0, 4).map((c) => (
                  <span
                    key={c.id}
                    title={c.name}
                    className="w-3.5 h-3.5 rounded-full border border-[#403027]/20"
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
              <span className="text-[11px] text-[#755B49]/80">
                {product.colors.length} shades
              </span>
            </div>
          )}

          {/* Price Baseline & CTAs */}
          <div className="pt-2 mt-auto space-y-3">
            <div className="flex items-baseline justify-between gap-2 border-t border-[#E9DCCB]/80 pt-3">
              <div className="flex items-baseline gap-2">
                <span className="text-base font-semibold text-[#403027] tabular-nums">
                  {formatINR(priceINR)}
                </span>
                {mrp && mrp > priceINR && (
                  <span className="text-xs text-[#B5A394] line-through tabular-nums">
                    {formatINR(mrp)}
                  </span>
                )}
              </div>
              {discountPct > 0 ? (
                <span className="text-[11px] font-medium text-[#755B49] tabular-nums">
                  Save {discountPct}%
                </span>
              ) : (
                <span className="text-[11px] text-[#755B49]">
                  {product.inStock ? 'In stock' : 'Out of stock'}
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => onOpenProduct(product)}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-[#403027] bg-white border border-[#E9DCCB] rounded-lg hover:border-[#B5A394] hover:bg-[#F3ECE2] transition-colors whitespace-nowrap shrink-0"
              >
                <Eye className="w-3.5 h-3.5 text-[#755B49]" aria-hidden="true" />
                <span>View &amp; Style</span>
              </button>

              <button
                type="button"
                disabled={!product.inStock}
                onClick={() => onQuickAddToCart(product)}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-[#F8F3EC] bg-[#403027] rounded-lg hover:bg-[#5A4437] disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
              >
                <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add to Cart</span>
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  };

  return (
    <section className="bg-[#F8F3EC] min-h-[80vh] pb-20">
      {/* Top Breadcrumb + Collection Switcher */}
      <div className="border-b border-[#E9DCCB] bg-[#F8F3EC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToCollections}
            className="self-start inline-flex items-center gap-2 text-xs font-medium text-[#755B49] hover:text-[#403027] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>All Collections</span>
          </button>

          <div
            className="flex items-center gap-5 overflow-x-auto pb-1 sm:pb-0 -mx-1 px-1"
            role="tablist"
            aria-label="Switch collection"
          >
            {CURATED_COLLECTIONS.map((col) => {
              const active = col.slug === 'the-outfit-affair';
              return (
                <button
                  key={col.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCollection(col.slug)}
                  className={`text-xs whitespace-nowrap shrink-0 py-1 border-b transition-colors ${
                    active
                      ? 'text-[#403027] font-semibold border-[#403027]'
                      : 'text-[#755B49] border-transparent hover:text-[#403027] hover:border-[#D9B7B0]'
                  }`}
                >
                  {col.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Fashion-Inspired Editorial Hero Banner */}
      <div className="relative bg-[#F3ECE2] border-b border-[#E9DCCB]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#755B49] font-medium">
              NAZRANA Fashion &amp; Lifestyle Boutique
            </p>
            <div className="space-y-2">
              <h1 className="font-display text-4xl sm:text-5xl text-[#403027] leading-[1.06] tracking-tight [text-wrap:balance]">
                {OUTFIT_AFFAIR_META.name}
              </h1>
              <p className="font-display italic text-xl sm:text-2xl text-[#755B49]">
                &ldquo;{OUTFIT_AFFAIR_META.tagline}&rdquo;
              </p>
            </div>

            <p className="text-sm sm:text-[15px] text-[#5C4639] leading-relaxed max-w-lg">
              {OUTFIT_AFFAIR_META.emotionalDescription}
            </p>

            <div className="text-xs text-[#403027]/80 flex flex-wrap items-center gap-x-2.5 gap-y-1 pt-1">
              <span>12 curated concepts</span>
              <span aria-hidden="true">·</span>
              <span>Sizes XS–XXL &amp; colour swatches</span>
              <span aria-hidden="true">·</span>
              <span>Custom card, wrap &amp; add-ons</span>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToShelf('featured')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-[#F8F3EC] bg-[#403027] rounded-lg hover:bg-[#5A4437] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Shop Featured</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveFilter('For Couples');
                  window.scrollTo({ top: 480, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-[#403027] bg-white/85 border border-[#E9DCCB] rounded-lg hover:bg-white hover:border-[#B5A394] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Couple Sets</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden border border-[#E9DCCB] bg-[#EFE8DD] shadow-[0_20px_44px_-24px_rgba(64,48,39,0.35)]">
              <SafeImage
                src={OUTFIT_AFFAIR_META.heroImage}
                alt="The Outfit Affair curated fashion and lifestyle gift hamper"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Filter & Sort Controls */}
      <div className="sticky top-16 z-30 bg-[#F8F3EC]/95 backdrop-blur-sm border-b border-[#E9DCCB]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-3.5 space-y-3">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {/* Filter Pills (single clean row on scroll) */}
            <div
              className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 -mx-1 px-1"
              role="group"
              aria-label="Filter The Outfit Affair hampers"
            >
              <button
                type="button"
                onClick={() => setActiveFilter('All')}
                className={`px-3.5 py-1.5 text-xs rounded-full border transition-colors whitespace-nowrap shrink-0 ${
                  activeFilter === 'All'
                    ? 'bg-[#403027] text-[#F8F3EC] border-[#403027] font-medium'
                    : 'bg-white text-[#403027] border-[#E9DCCB] hover:border-[#B5A394]'
                }`}
              >
                All ({products.length})
              </button>
              {OUTFIT_FILTERS.map((tag) => {
                const selected = activeFilter === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setActiveFilter(tag)}
                    className={`px-3.5 py-1.5 text-xs rounded-full border transition-colors whitespace-nowrap shrink-0 ${
                      selected
                        ? 'bg-[#403027] text-[#F8F3EC] border-[#403027] font-medium'
                        : 'bg-white text-[#403027] border-[#E9DCCB] hover:border-[#B5A394]'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>

            {/* Price Filter & Sort */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <label className="sr-only" htmlFor="oa-price-filter">
                Filter by budget
              </label>
              <select
                id="oa-price-filter"
                value={budgetFilter}
                onChange={(e) => setBudgetFilter(e.target.value as BudgetFilter)}
                className="h-9 px-3 text-xs text-[#403027] bg-white border border-[#E9DCCB] rounded-lg focus:outline-none focus:border-[#755B49]"
              >
                {INR_BUDGET_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.id === 'all' ? 'Budget: All' : opt.label}
                  </option>
                ))}
              </select>

              <label className="sr-only" htmlFor="oa-sort-select">
                Sort hampers
              </label>
              <select
                id="oa-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as OutfitSortOption)}
                className="h-9 px-3 text-xs text-[#403027] bg-white border border-[#E9DCCB] rounded-lg focus:outline-none focus:border-[#755B49]"
              >
                <option value="featured">Sort: Featured</option>
                <option value="popular">Sort: Popularity</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="newest">Sort: New Arrivals</option>
              </select>

              {isFilteredView && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-medium text-[#755B49] hover:text-[#403027] underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Quick Jump Shelf Links when viewing all 9 sections */}
          {!isFilteredView && (
            <div className="flex items-center gap-4 overflow-x-auto pt-1 text-[11px] text-[#755B49] border-t border-[#E9DCCB]/60">
              {OUTFIT_SECTIONS.map((sec) => (
                <button
                  key={sec.key}
                  type="button"
                  onClick={() => scrollToShelf(sec.key)}
                  className={`whitespace-nowrap shrink-0 py-0.5 transition-colors ${
                    activeJump === sec.key
                      ? 'text-[#403027] font-semibold'
                      : 'hover:text-[#403027]'
                  }`}
                >
                  {sec.title}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main Content: Either Filtered Grid or All 9 Curated Sections */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 space-y-14 sm:space-y-16">
        {isFilteredView ? (
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-xs text-[#755B49]">
              <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="tabular-nums font-medium text-[#403027]">
                {filteredList.length} {filteredList.length === 1 ? 'hamper' : 'hampers'}
              </span>
              {activeFilter !== 'All' && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{activeFilter}</span>
                </>
              )}
            </div>

            {filteredList.length === 0 ? (
              <div className="bg-[#FFFDF9] border border-[#E9DCCB] rounded-2xl py-16 px-6 text-center space-y-4">
                <p className="font-display text-2xl text-[#403027]">
                  No hampers match your selected filters
                </p>
                <p className="text-sm text-[#755B49]">
                  Try widening the price range or switching back to all Outfit Affair hampers.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-5 py-2.5 text-xs font-medium text-[#F8F3EC] bg-[#403027] rounded-lg hover:bg-[#5A4437] transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
                {filteredList.map(renderCard)}
              </div>
            )}
          </div>
        ) : (
          OUTFIT_SECTIONS.map((section, idx) => {
            const items = products.filter((p) =>
              p.sections.includes(section.key)
            );
            if (items.length === 0) return null;

            return (
              <div
                key={section.key}
                id={`oa-shelf-${section.key}`}
                className="scroll-mt-40 space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#E9DCCB] pb-4">
                  <div className="space-y-1">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#B5A394] tabular-nums">
                      0{idx + 1}
                    </p>
                    <h2 className="font-display text-3xl sm:text-[34px] text-[#403027] leading-tight">
                      {section.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#755B49]">{section.subtitle}</p>
                  </div>
                  <span className="text-xs text-[#755B49] tabular-nums shrink-0">
                    {items.length} curated {items.length === 1 ? 'box' : 'boxes'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
                  {items.map(renderCard)}
                </div>
              </div>
            );
          })
        )}

        {/* Calm Editorial Note About Sample Editability */}
        <div className="border-t border-[#E9DCCB] pt-8 text-center">
          <p className="text-xs text-[#755B49] max-w-2xl mx-auto leading-relaxed">
            Every hamper in <span className="font-medium text-[#403027]">The Outfit Affair</span> is configured with editable sample details, prices in INR, colour swatches, and size availability—ready to be updated with your studio photography and live inventory anytime.
          </p>
        </div>
      </div>
    </section>
  );
};
