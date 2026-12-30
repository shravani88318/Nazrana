import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Briefcase,
  Eye,
  Gift,
  ShoppingBag,
  SlidersHorizontal,
} from 'lucide-react';
import {
  CURATED_COLLECTIONS,
  getCuratedCollectionBySlug,
  getCuratedCollectionProducts,
} from '../data/curatedCollections';
import {
  BudgetFilter,
  formatINR,
  INR_BUDGET_OPTIONS,
  matchesBudgetFilter,
} from '../lib/currency';
import {
  ApprovedSkincareBrand,
  BrandSlug,
  SkincareProductItem,
  SkincareVariantOption,
} from '../data/indianSkincareCatalog';
import { CartItem, CuratedCollectionSlug, HamperProduct } from '../types/hamper';
import { HamperVisual } from './HamperVisual';
import { IndianSkincareSection } from './IndianSkincareSection';
import { SafeImage } from './SafeImage';
import { WishlistHeartButton } from './WishlistHeartButton';

type CollectionSortOption = 'popular' | 'price-asc' | 'price-desc' | 'newest';

interface CuratedCollectionDetailPageProps {
  slug: CuratedCollectionSlug;
  products: HamperProduct[];
  wishlist: string[];
  onBackToCollections: () => void;
  onSelectCollection: (slug: CuratedCollectionSlug) => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: HamperProduct) => void;
  onAddCustomSkincareCartItem?: (item: CartItem) => void;
  onAddBrandProductToCart?: (product: SkincareProductItem, variant: SkincareVariantOption) => void;
  onOpenBrandPage?: (slug: BrandSlug) => void;
  onOpenBrandBuilder?: (
    brand?: ApprovedSkincareBrand,
    preloadItem?: SkincareProductItem,
    variant?: SkincareVariantOption
  ) => void;
  onSelectProduct: (product: HamperProduct) => void;
  onGoToBuilder: (presetStyle?: 'All' | 'Modern' | 'Traditional') => void;
  onGoToCorporate?: () => void;
}

export const CuratedCollectionDetailPage: React.FC<CuratedCollectionDetailPageProps> = ({
  slug,
  products,
  wishlist,
  onBackToCollections,
  onSelectCollection,
  onToggleWishlist,
  onAddToCart,
  onAddCustomSkincareCartItem,
  onAddBrandProductToCart,
  onOpenBrandPage,
  onOpenBrandBuilder,
  onSelectProduct,
  onGoToBuilder,
  onGoToCorporate,
}) => {
  const [sortBy, setSortBy] = useState<CollectionSortOption>('popular');
  const [budgetFilter, setBudgetFilter] = useState<BudgetFilter>('all');

  // Reset filters cleanly when switching between collections
  useEffect(() => {
    setSortBy('popular');
    setBudgetFilter('all');
  }, [slug]);

  const collection = getCuratedCollectionBySlug(slug);

  const baseProducts = useMemo(
    () => getCuratedCollectionProducts(slug, products),
    [slug, products]
  );

  const filteredProducts = useMemo(() => {
    const list = baseProducts.filter((item) => {
      const price = item.priceINR ?? item.price;
      return matchesBudgetFilter(price, budgetFilter);
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => (a.priceINR ?? a.price) - (b.priceINR ?? b.price));
        break;
      case 'price-desc':
        sorted.sort((a, b) => (b.priceINR ?? b.price) - (a.priceINR ?? a.price));
        break;
      case 'newest':
        sorted.sort((a, b) => {
          const aNew = a.tag === 'New Arrival' ? 1 : 0;
          const bNew = b.tag === 'New Arrival' ? 1 : 0;
          if (bNew !== aNew) return bNew - aNew;
          return b.popularity - a.popularity;
        });
        break;
      case 'popular':
      default:
        sorted.sort((a, b) => b.popularity - a.popularity);
        break;
    }
    return sorted;
  }, [baseProducts, budgetFilter, sortBy]);

  if (!collection) {
    return (
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-20 text-center space-y-4">
        <p className="font-display text-3xl text-[#403027]">Collection not found</p>
        <button
          type="button"
          onClick={onBackToCollections}
          className="px-5 py-2.5 text-xs font-medium text-[#F8F3EC] bg-[#403027] rounded-lg hover:bg-[#5A4437] transition-colors"
        >
          Back to All Collections
        </button>
      </div>
    );
  }

  const hasActiveFilter = budgetFilter !== 'all' || sortBy !== 'popular';

  return (
    <section className="bg-[#F8F3EC] min-h-[75vh] pb-16">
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
            {CURATED_COLLECTIONS.map((item) => {
              const active = item.slug === slug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCollection(item.slug)}
                  className={`text-xs whitespace-nowrap shrink-0 py-1 border-b transition-colors ${
                    active
                      ? 'text-[#403027] font-semibold border-[#403027]'
                      : 'text-[#755B49] border-transparent hover:text-[#403027] hover:border-[#D9B7B0]'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Themed Editorial Collection Banner */}
      <div
        className="border-b border-[#E9DCCB]"
        style={{ backgroundColor: collection.bannerBgHex }}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#755B49] font-medium">
              {collection.category}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl text-[#403027] leading-[1.08] tracking-tight [text-wrap:balance]">
              {collection.name}
            </h1>
            <p className="text-sm sm:text-base text-[#5C4639] leading-relaxed max-w-xl">
              {collection.emotionalDescription}
            </p>

            {/* Unboxed Curated Highlights */}
            <div className="pt-1">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#755B49] mb-2">
                Curated inside this collection
              </p>
              <p className="text-xs sm:text-[13px] text-[#403027]/85 leading-relaxed">
                {collection.highlights.join(' · ')}
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onGoToBuilder(collection.isTraditional ? 'Traditional' : 'All')
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#F8F3EC] bg-[#403027] rounded-lg hover:bg-[#5A4437] transition-colors whitespace-nowrap shrink-0"
              >
                <Gift className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Customise a Box</span>
              </button>

              {slug === 'self-care-sundays' && (
                <a
                  href="#shop-by-brand"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#403027] bg-white/85 border border-[#E9DCCB] rounded-lg hover:bg-white hover:border-[#B5A394] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Shop by Brand</span>
                </a>
              )}

              {slug === 'corporate-elegance' && onGoToCorporate && (
                <button
                  type="button"
                  onClick={onGoToCorporate}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#403027] bg-white/85 border border-[#E9DCCB] rounded-lg hover:bg-white hover:border-[#B5A394] transition-colors whitespace-nowrap shrink-0"
                >
                  <Briefcase className="w-3.5 h-3.5 text-[#755B49]" aria-hidden="true" />
                  <span>Bulk &amp; Corporate Enquiry</span>
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E9DCCB] bg-[#EFE8DD] shadow-[0_18px_40px_-24px_rgba(64,48,39,0.35)]">
              <SafeImage
                src={collection.image}
                alt={`${collection.name} collection showcase`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Filter & Sort Toolbar + Product Grid */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E9DCCB] pb-5">
          <div className="flex items-center gap-2.5 text-xs text-[#755B49]">
            <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="tabular-nums font-medium text-[#403027]">
              {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'hamper' : 'hampers'}
            </span>
            <span aria-hidden="true">·</span>
            <span>Sample curated showcase</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="sr-only" htmlFor="collection-budget-filter">
              Filter by price range
            </label>
            <select
              id="collection-budget-filter"
              value={budgetFilter}
              onChange={(e) => setBudgetFilter(e.target.value as BudgetFilter)}
              className="h-9 px-3 text-xs text-[#403027] bg-white border border-[#E9DCCB] rounded-lg focus:outline-none focus:border-[#755B49]"
            >
              {INR_BUDGET_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.id === 'all' ? 'Price Range: All' : opt.label}
                </option>
              ))}
            </select>

            <label className="sr-only" htmlFor="collection-sort-select">
              Sort products
            </label>
            <select
              id="collection-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as CollectionSortOption)}
              className="h-9 px-3 text-xs text-[#403027] bg-white border border-[#E9DCCB] rounded-lg focus:outline-none focus:border-[#755B49]"
            >
              <option value="popular">Sort: Popularity</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="newest">Sort: New Arrivals</option>
            </select>

            {hasActiveFilter && (
              <button
                type="button"
                onClick={() => {
                  setBudgetFilter('all');
                  setSortBy('popular');
                }}
                className="text-xs font-medium text-[#755B49] hover:text-[#403027] underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-[#FFFDF9] border border-[#E9DCCB] rounded-2xl py-16 px-6 text-center space-y-4">
            <p className="font-display text-2xl text-[#403027]">
              No hampers match this price range
            </p>
            <p className="text-sm text-[#755B49] max-w-md mx-auto">
              Try widening your budget filter to explore all curated pieces in {collection.name}.
            </p>
            <button
              type="button"
              onClick={() => setBudgetFilter('all')}
              className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-medium text-[#F8F3EC] bg-[#403027] rounded-lg hover:bg-[#5A4437] transition-colors"
            >
              Show All Prices
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {filteredProducts.map((product) => {
              const priceINR = product.priceINR ?? product.price;
              const isWishlisted = wishlist.includes(product.id);

              return (
                <article
                  key={product.id}
                  className="group flex flex-col bg-[#FFFDF9] border border-[#E9DCCB] rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D9B7B0] hover:shadow-[0_14px_30px_-16px_rgba(64,48,39,0.2)]"
                >
                  {/* 4:3 Product Image + Wishlist Heart */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE8DD]">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      aria-label={`View details for ${product.name}`}
                      className="w-full h-full block focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#755B49]"
                    >
                      <HamperVisual
                        product={product}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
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

                  {/* Card Copy & Actions */}
                  <div className="flex-1 flex flex-col p-5 space-y-3">
                    <div className="space-y-1.5">
                      <p className="text-[11px] uppercase tracking-[0.12em] text-[#755B49] truncate">
                        {product.tag ? `${product.tag} · ` : ''}
                        {product.category}
                      </p>

                      <h2 className="text-[17px] font-semibold text-[#403027] leading-snug">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="text-left hover:text-[#755B49] transition-colors"
                        >
                          {product.name}
                        </button>
                      </h2>

                      <p className="text-xs text-[#755B49] leading-relaxed line-clamp-2">
                        {product.description}
                      </p>
                    </div>

                    <div className="pt-2 mt-auto space-y-3">
                      <div className="flex items-baseline justify-between gap-2 border-t border-[#E9DCCB]/80 pt-3">
                        <span className="text-base font-semibold text-[#403027] tabular-nums">
                          {formatINR(priceINR)}
                        </span>
                        <span className="text-[11px] text-[#755B49]">
                          {product.inStock ? 'In stock' : 'Out of stock'}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-[#403027] bg-white border border-[#E9DCCB] rounded-lg hover:border-[#B5A394] hover:bg-[#F3ECE2] transition-colors whitespace-nowrap shrink-0"
                        >
                          <Eye className="w-3.5 h-3.5 text-[#755B49]" aria-hidden="true" />
                          <span>View Details</span>
                        </button>

                        <button
                          type="button"
                          disabled={!product.inStock}
                          onClick={() => onAddToCart(product)}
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
            })}
          </div>
        )}

        {slug === 'self-care-sundays' && (
          <div className="pt-4 border-t border-[#E9DCCB]">
            <IndianSkincareSection
              wishlist={wishlist}
              onToggleWishlist={onToggleWishlist}
              onAddToCart={onAddToCart}
              onAddCustomSkincareCartItem={onAddCustomSkincareCartItem}
              onAddBrandProductToCart={onAddBrandProductToCart}
              onOpenBrandPage={onOpenBrandPage}
              onOpenBrandBuilder={onOpenBrandBuilder}
            />
          </div>
        )}
      </div>
    </section>
  );
};
