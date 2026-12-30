import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Eye,
  Gift,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ALL_SKINCARE_HAMPERS,
  APPROVED_SKINCARE_BRANDS,
  ApprovedSkincareBrand,
  BRAND_CURATED_HAMPERS,
  BrandSlug,
  INDIAN_SKINCARE_HAMPERS,
  INDIAN_SKINCARE_ITEMS,
  IndianSkincareHamper,
  SKINCARE_BRAND_PROFILES,
  SkincareProductItem,
  SkincareVariantOption,
} from '../data/indianSkincareCatalog';
import { formatINR } from '../lib/currency';
import { CartItem, HamperProduct } from '../types/hamper';
import {
  SkincareBrandCardVisual,
  SkincareHamperVisual,
  SkincareProductImage,
} from './SkincareProductImage';
import { SkincareProductModal } from './SkincareProductModal';
import { WishlistHeartButton } from './WishlistHeartButton';

interface IndianSkincareSectionProps {
  wishlist: string[];
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: HamperProduct) => void;
  onAddCustomSkincareCartItem?: (item: CartItem) => void;
  onAddBrandProductToCart?: (product: SkincareProductItem, variant: SkincareVariantOption) => void;
  onOpenBrandPage?: (slug: BrandSlug) => void;
  onOpenBrandBuilder?: (brand?: ApprovedSkincareBrand, preloadItem?: SkincareProductItem, variant?: SkincareVariantOption) => void;
}

export const IndianSkincareSection: React.FC<IndianSkincareSectionProps> = ({
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onAddCustomSkincareCartItem,
  onAddBrandProductToCart,
  onOpenBrandPage,
  onOpenBrandBuilder,
}) => {
  // Multi-select brand filter ("Shop by Brand")
  const [selectedBrands, setSelectedBrands] = useState<ApprovedSkincareBrand[]>([]);
  const [variantChoices, setVariantChoices] = useState<Record<string, string>>({});
  const [activeProduct, setActiveProduct] = useState<SkincareProductItem | null>(null);
  const [customizing, setCustomizing] = useState<IndianSkincareHamper | null>(null);
  const [selectedItemIds, setSelectedItemIds] = useState<string[]>([]);
  const [hamperBrandTab, setHamperBrandTab] = useState<ApprovedSkincareBrand | 'All'>('All');

  const toggleBrandFilter = (brand: ApprovedSkincareBrand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const clearBrandFilters = () => {
    setSelectedBrands([]);
    setHamperBrandTab('All');
  };

  const getActiveVariant = (item: SkincareProductItem): SkincareVariantOption => {
    const chosenId = variantChoices[item.id];
    return item.variants.find((v) => v.id === chosenId) ?? item.variants[0];
  };

  const filteredProducts = useMemo(() => {
    if (selectedBrands.length === 0) return INDIAN_SKINCARE_ITEMS;
    return INDIAN_SKINCARE_ITEMS.filter((item) => selectedBrands.includes(item.brand));
  }, [selectedBrands]);

  const filteredBrandHampers = useMemo(() => {
    if (selectedBrands.length > 0) {
      return BRAND_CURATED_HAMPERS.filter((h) =>
        h.brands.some((b) => selectedBrands.includes(b))
      );
    }
    if (hamperBrandTab !== 'All') {
      return BRAND_CURATED_HAMPERS.filter((h) => h.brands.includes(hamperBrandTab));
    }
    return BRAND_CURATED_HAMPERS;
  }, [selectedBrands, hamperBrandTab]);

  const filteredMixedHampers = useMemo(() => {
    if (selectedBrands.length === 0) return INDIAN_SKINCARE_HAMPERS;
    return INDIAN_SKINCARE_HAMPERS.filter((h) =>
      h.brands.some((b) => selectedBrands.includes(b))
    );
  }, [selectedBrands]);

  const handleAddBrandItem = (item: SkincareProductItem, variant: SkincareVariantOption) => {
    if (onAddBrandProductToCart) {
      onAddBrandProductToCart(item, variant);
      return;
    }
    if (onAddCustomSkincareCartItem) {
      onAddCustomSkincareCartItem({
        id: `${item.id}::${variant.id}`,
        type: 'ready',
        productId: item.id,
        name: `${item.brand} ${item.name}`,
        subtitle: `${variant.label} · ${item.type}`,
        image: variant.image ?? item.image ?? '',
        unitPrice: variant.samplePriceINR,
        priceINR: variant.samplePriceINR,
        quantity: 1,
      });
    }
  };

  const openCustomizer = (hamper: IndianSkincareHamper) => {
    setCustomizing(hamper);
    setSelectedItemIds(hamper.defaultItemIds);
  };

  const toggleItem = (id: string) => {
    setSelectedItemIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const customItemsSelected = useMemo(
    () => INDIAN_SKINCARE_ITEMS.filter((i) => selectedItemIds.includes(i.id)),
    [selectedItemIds]
  );

  const customItemsTotal = useMemo(
    () => customItemsSelected.reduce((sum, i) => sum + i.samplePriceINR, 0),
    [customItemsSelected]
  );

  const customGrandTotal = customizing
    ? customItemsTotal + customizing.packagingFeeINR
    : 0;

  const handleConfirmCustomHamper = () => {
    if (!customizing || customItemsSelected.length === 0) return;
    if (onAddCustomSkincareCartItem) {
      onAddCustomSkincareCartItem({
        id: `in-sk-custom-${customizing.id}-${Date.now()}`,
        type: 'ready',
        productId: customizing.id,
        name: `${customizing.name} (Customised)`,
        subtitle: customItemsSelected.map((i) => `${i.brand} ${i.name}`).join(' · ').slice(0, 140),
        image: customizing.image,
        unitPrice: customGrandTotal,
        priceINR: customGrandTotal,
        quantity: 1,
      });
    } else {
      onAddToCart({
        ...customizing,
        price: customGrandTotal,
        priceINR: customGrandTotal,
        includes: customItemsSelected.map((i) => `${i.brand} ${i.name} (${i.size})`),
      });
    }
    setCustomizing(null);
  };

  const brandProductCounts = useMemo(() => {
    const map: Record<string, number> = {};
    INDIAN_SKINCARE_ITEMS.forEach((p) => {
      map[p.brand] = (map[p.brand] || 0) + 1;
    });
    return map;
  }, []);

  return (
    <div id="shop-by-brand" className="mt-10 space-y-16">
      {/* ── 1. SHOP BY BRAND SHOWCASE ──────────────────────────────── */}
      <div className="space-y-7">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E9DCCB] pb-5">
          <div className="space-y-2 max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#755B49] font-medium">
              Beauty &amp; Skincare Boutique · India
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#403027] leading-tight [text-wrap:balance]">
              SHOP BY BRAND
            </h2>
            <p className="text-sm sm:text-base text-[#755B49]">
              Your favourite beauty brands, beautifully wrapped.
            </p>
          </div>
          {onOpenBrandBuilder && (
            <button
              type="button"
              onClick={() => onOpenBrandBuilder(selectedBrands[0])}
              className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#F8F3EC] bg-[#403027] rounded-lg hover:bg-[#5A4437] transition-colors whitespace-nowrap shrink-0"
            >
              <Gift className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Build Your Own Brand Hamper</span>
            </button>
          )}
        </div>

        {/* 7 Clickable Brand Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SKINCARE_BRAND_PROFILES.map((brand) => {
            const count = brandProductCounts[brand.name] ?? 0;
            return (
              <article
                key={brand.slug}
                className="group flex flex-col rounded-2xl border overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D9B7B0] bg-[#FFFDF9]"
                style={{ borderColor: brand.borderHex }}
              >
                <button
                  type="button"
                  onClick={() => onOpenBrandPage?.(brand.slug)}
                  aria-label={`Explore ${brand.name} products`}
                  className="relative aspect-[4/3] w-full overflow-hidden text-left bg-white border-b border-[#E9DCCB]/60"
                >
                  <SkincareBrandCardVisual brand={brand} />
                  {/* Subtle typographic brand monogram crest */}
                  <div
                    className="absolute bottom-2.5 left-2.5 w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-display font-semibold tracking-wider shadow-sm border border-[#E9DCCB] bg-[#FFFDF9]/95"
                    style={{ color: brand.accentHex }}
                    aria-hidden="true"
                  >
                    {brand.monogram}
                  </div>
                </button>

                <div className="flex-1 flex flex-col p-4 space-y-2.5">
                  <div className="space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl text-[#403027] leading-snug">
                        {brand.name}
                      </h3>
                      <span className="text-[11px] text-[#755B49] tabular-nums shrink-0">
                        {count} items
                      </span>
                    </div>
                    <p className="text-[11px] text-[#755B49] truncate">
                      {brand.signatureFocus}
                    </p>
                  </div>

                  <p className="text-xs text-[#5C4639] leading-relaxed line-clamp-2">
                    {brand.shortDescription}
                  </p>

                  <div className="pt-2 mt-auto border-t border-[#E9DCCB]/70 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenBrandPage?.(brand.slug)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#403027] hover:text-[#755B49] transition-colors whitespace-nowrap"
                    >
                      <span>Explore Products</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}

          {/* 8th Editorial Card: Build Your Own Multi-Brand Hamper */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E9DCCB] bg-[#F6EDE9] p-5">
            <div className="space-y-3">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#755B49] font-medium">
                Mix &amp; Match Studio
              </p>
              <h3 className="font-display text-2xl text-[#403027] leading-snug">
                Build a Custom Brand Hamper
              </h3>
              <p className="text-xs text-[#5C4639] leading-relaxed">
                Pick products across one or more approved brands, choose exact sizes, add chocolates, candles, mugs &amp; a handwritten card with live pricing.
              </p>
            </div>
            <div className="pt-5">
              <button
                type="button"
                onClick={() => onOpenBrandBuilder?.()}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-[#F8F3EC] bg-[#403027] rounded-lg hover:bg-[#5A4437] transition-colors whitespace-nowrap"
              >
                <Gift className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Start Building</span>
              </button>
            </div>
          </div>
        </div>

        <p className="text-[11px] text-[#755B49]/90 leading-relaxed">
          Honest curation note: Product names, pack formats, sizes, and indicative INR MRPs are verified against official brand listings, and every card displays genuine official brand product photography — no AI-generated packaging. NAZRANA curates hampers independently and does not claim official brand partnerships or brand-issued gift sets.
        </p>
      </div>

      {/* ── 2. MULTI-SELECT FILTER BY BRAND + PRODUCTS ─────────────── */}
      <div className="space-y-6 pt-10 border-t border-[#E9DCCB]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#755B49] font-medium inline-flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Shop by Brand</span>
            </p>
            <h3 className="font-display text-3xl text-[#403027]">
              Skincare &amp; Beauty Essentials
            </h3>
            <p className="text-xs sm:text-sm text-[#755B49]">
              Select one or more brands to compare products, pick sizes, and add directly to your bag or hamper tray.
            </p>
          </div>
          <p className="text-xs text-[#755B49] tabular-nums">
            Showing {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'product' : 'products'}
            {selectedBrands.length > 0 ? ` across ${selectedBrands.length} selected` : ''}
          </p>
        </div>

        {/* Multi-Select Brand Filter Controls */}
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter skincare products by brand"
        >
          {APPROVED_SKINCARE_BRANDS.map((brand) => {
            const active = selectedBrands.includes(brand);
            return (
              <button
                key={brand}
                type="button"
                aria-pressed={active}
                onClick={() => toggleBrandFilter(brand)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#403027] text-[#F8F3EC] border-[#403027] font-medium'
                    : 'bg-white text-[#403027] border-[#E9DCCB] hover:border-[#D9B7B0] hover:bg-[#F8F3EC]'
                }`}
              >
                {active && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                <span>{brand}</span>
              </button>
            );
          })}

          {selectedBrands.length > 0 && (
            <button
              type="button"
              onClick={clearBrandFilters}
              className="px-3 py-2 text-xs font-medium text-[#755B49] hover:text-[#403027] underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Clear Filters
            </button>
          )}
        </div>

        {/* Filtered Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredProducts.map((item) => {
            const activeVariant = getActiveVariant(item);
            const isWishlisted = wishlist.includes(item.id);
            return (
              <article
                key={item.id}
                className="group flex flex-col bg-[#FFFDF9] border border-[#E9DCCB] rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D9B7B0]"
              >
                <div className="relative aspect-[4/3] bg-[#FAF8F5] overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setActiveProduct(item)}
                    aria-label={`View details for ${item.brand} ${item.name}`}
                    className="w-full h-full block"
                  >
                    <SkincareProductImage
                      src={activeVariant.image ?? item.image}
                      brand={item.brand}
                      name={item.name}
                      variantLabel={activeVariant.label}
                      packFormat={item.packFormat}
                      toneHex={item.toneHex}
                    />
                  </button>
                  <div className="absolute top-2.5 right-2.5 z-10">
                    <WishlistHeartButton
                      active={isWishlisted}
                      onToggle={() => onToggleWishlist(item.id)}
                      productName={`${item.brand} ${item.name}`}
                      size="sm"
                    />
                  </div>
                </div>

                <div className="flex-1 flex flex-col p-4 space-y-2.5">
                  <div className="space-y-1">
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[#755B49] truncate">
                      {item.brand} · {item.type}
                    </p>
                    <h4 className="text-sm font-semibold text-[#403027] leading-snug line-clamp-2">
                      <button
                        type="button"
                        onClick={() => setActiveProduct(item)}
                        className="text-left hover:text-[#755B49] transition-colors"
                      >
                        {item.name}
                      </button>
                    </h4>
                  </div>

                  {/* Variant / Size Selector */}
                  {item.variants.length > 1 ? (
                    <select
                      aria-label={`Choose size or variant for ${item.name}`}
                      value={activeVariant.id}
                      onChange={(e) =>
                        setVariantChoices((prev) => ({
                          ...prev,
                          [item.id]: e.target.value,
                        }))
                      }
                      className="w-full px-2.5 py-1.5 text-[11px] bg-[#F8F3EC] border border-[#E9DCCB] rounded-lg text-[#403027] focus:outline-none focus:border-[#755B49]"
                    >
                      {item.variants.map((v) => (
                        <option key={v.id} value={v.id}>
                          {v.label} — {formatINR(v.samplePriceINR)}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <p className="text-[11px] text-[#755B49]">{activeVariant.label}</p>
                  )}

                  <div className="pt-2 mt-auto space-y-2.5 border-t border-[#E9DCCB]/75">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-[#403027] tabular-nums">
                        {formatINR(activeVariant.samplePriceINR)}
                      </span>
                      <span className="text-[10.5px] text-[#755B49]">Indicative INR MRP</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveProduct(item)}
                        className="inline-flex items-center justify-center gap-1 px-2.5 py-2 text-[11px] font-medium text-[#403027] bg-white border border-[#E9DCCB] rounded-lg hover:bg-[#F3ECE2] transition-colors whitespace-nowrap"
                      >
                        <Eye className="w-3 h-3 text-[#755B49]" aria-hidden="true" />
                        <span>Details</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleAddBrandItem(item, activeVariant)}
                        className="inline-flex items-center justify-center gap-1 px-2.5 py-2 text-[11px] font-medium text-[#F8F3EC] bg-[#403027] rounded-lg hover:bg-[#5A4437] transition-colors whitespace-nowrap"
                      >
                        <ShoppingBag className="w-3 h-3" aria-hidden="true" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* ── 3. CURATED HAMPERS BY BRAND ────────────────────────────── */}
      <div className="space-y-6 pt-10 border-t border-[#E9DCCB]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#755B49] font-medium inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Brand Gifting Recommendations</span>
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#403027] leading-tight">
              CURATED HAMPERS BY BRAND
            </h2>
            <p className="text-xs sm:text-sm text-[#755B49]">
              Thoughtful hamper concepts curated around your selected brands using India-available essentials — not official brand-issued gift sets.
            </p>
          </div>
          {selectedBrands.length > 0 && (
            <button
              type="button"
              onClick={clearBrandFilters}
              className="text-xs font-medium text-[#755B49] hover:text-[#403027] underline underline-offset-4 whitespace-nowrap self-start md:self-auto"
            >
              Show All Brands
            </button>
          )}
        </div>

        {/* Brand Tabs (when multi-select filter is clear) */}
        {selectedBrands.length === 0 && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {(['All', ...APPROVED_SKINCARE_BRANDS] as const).map((tab) => {
              const active = hamperBrandTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setHamperBrandTab(tab)}
                  className={`px-3.5 py-1.5 text-xs rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#403027] text-[#F8F3EC] border-[#403027] font-medium'
                      : 'bg-white text-[#403027] border-[#E9DCCB] hover:border-[#D9B7B0]'
                  }`}
                >
                  {tab === 'All' ? 'All 7 Brands' : tab}
                </button>
              );
            })}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBrandHampers.map((hamper) => {
            const isWishlisted = wishlist.includes(hamper.id);
            return (
              <article
                key={hamper.id}
                className="group flex flex-col bg-[#FFFDF9] border border-[#E9DCCB] rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D9B7B0]"
              >
                <div className="relative aspect-[4/3] bg-[#FAF8F5] overflow-hidden">
                  <SkincareHamperVisual hamper={hamper} />
                  <div className="absolute top-2.5 right-2.5 z-10">
                    <WishlistHeartButton
                      active={isWishlisted}
                      onToggle={() => onToggleWishlist(hamper.id)}
                      productName={hamper.name}
                      size="sm"
                    />
                  </div>
                </div>

                <div className="flex-1 flex flex-col p-5 space-y-2.5">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#755B49]">
                    {hamper.brands.join(' · ')}
                  </p>
                  <h3 className="font-display text-2xl text-[#403027] leading-snug">
                    {hamper.name}
                  </h3>
                  <p className="text-xs text-[#5C4639] leading-relaxed">
                    {hamper.description}
                  </p>
                  <ul className="text-[11px] text-[#5C4639] space-y-1 pt-0.5">
                    {hamper.includes.map((line) => (
                      <li key={line} className="truncate">
                        · {line}
                      </li>
                    ))}
                  </ul>
                  <p className="text-[10.5px] text-[#755B49]/90 italic">
                    {hamper.routineNote}
                  </p>

                  <div className="pt-3 mt-auto border-t border-[#E9DCCB]/75 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-base font-semibold text-[#403027] tabular-nums">
                        {formatINR(hamper.priceINR ?? hamper.price)}
                      </p>
                      <p className="text-[10px] text-[#755B49]">Incl. keepsake box</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openCustomizer(hamper)}
                        className="px-3 py-2 text-[11px] font-medium text-[#403027] bg-white border border-[#E9DCCB] rounded-lg hover:bg-[#F3ECE2] transition-colors whitespace-nowrap"
                      >
                        Customise
                      </button>
                      <button
                        type="button"
                        onClick={() => onAddToCart(hamper)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-[11px] font-medium text-[#F8F3EC] bg-[#403027] rounded-lg hover:bg-[#5A4437] transition-colors whitespace-nowrap"
                      >
                        <ShoppingBag className="w-3 h-3" aria-hidden="true" />
                        <span>Add to Cart</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* ── 4. MIXED MULTI-BRAND SKINCARE HAMPERS (PRESERVED) ──────── */}
      {filteredMixedHampers.length > 0 && (
        <div className="space-y-6 pt-10 border-t border-[#E9DCCB]">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#755B49] font-medium">
              Multi-Brand Self-Care Pairings
            </p>
            <h3 className="font-display text-3xl text-[#403027] leading-tight">
              Mixed Skincare Gift Boxes
            </h3>
            <p className="text-xs sm:text-sm text-[#755B49]">
              Gentle, hydration-focused combinations blending complementary approved brands with zero harsh active conflicts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredMixedHampers.map((hamper) => {
              const isWishlisted = wishlist.includes(hamper.id);
              return (
                <article
                  key={hamper.id}
                  className="group flex flex-col bg-[#FFFDF9] border border-[#E9DCCB] rounded-2xl overflow-hidden hover:border-[#D9B7B0] transition-all"
                >
                  <div className="relative aspect-[4/3] bg-[#FAF8F5] overflow-hidden">
                    <SkincareHamperVisual hamper={hamper} compact />
                    <div className="absolute top-2.5 right-2.5 z-10">
                      <WishlistHeartButton
                        active={isWishlisted}
                        onToggle={() => onToggleWishlist(hamper.id)}
                        productName={hamper.name}
                        size="sm"
                      />
                    </div>
                  </div>
                  <div className="flex-1 flex flex-col p-4 space-y-2">
                    <p className="text-[10.5px] uppercase tracking-[0.12em] text-[#755B49] truncate">
                      {hamper.brands.join(' · ')}
                    </p>
                    <h4 className="font-display text-xl text-[#403027] leading-snug">
                      {hamper.name}
                    </h4>
                    <ul className="text-[11px] text-[#5C4639] space-y-1">
                      {hamper.includes.slice(0, 4).map((line) => (
                        <li key={line} className="truncate">
                          · {line}
                        </li>
                      ))}
                    </ul>
                    <div className="pt-2 mt-auto border-t border-[#E9DCCB]/75 space-y-2">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-semibold text-[#403027] tabular-nums">
                          {formatINR(hamper.priceINR ?? hamper.price)}
                        </span>
                        <span className="text-[10px] text-[#755B49]">Indicative INR MRP</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => openCustomizer(hamper)}
                          className="px-2.5 py-2 text-[11px] font-medium text-[#403027] bg-white border border-[#E9DCCB] rounded-lg hover:bg-[#F3ECE2] transition-colors whitespace-nowrap"
                        >
                          Customise
                        </button>
                        <button
                          type="button"
                          onClick={() => onAddToCart(hamper)}
                          className="inline-flex items-center justify-center gap-1 px-2.5 py-2 text-[11px] font-medium text-[#F8F3EC] bg-[#403027] rounded-lg hover:bg-[#5A4437] transition-colors whitespace-nowrap"
                        >
                          <ShoppingBag className="w-3 h-3" aria-hidden="true" />
                          <span>Add</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* Product Detail Modal */}
      <SkincareProductModal
        product={activeProduct}
        initialVariantId={activeProduct ? getActiveVariant(activeProduct).id : undefined}
        isWishlisted={activeProduct ? wishlist.includes(activeProduct.id) : false}
        onClose={() => setActiveProduct(null)}
        onToggleWishlist={onToggleWishlist}
        onAddToCart={handleAddBrandItem}
        onAddToBuilder={
          onOpenBrandBuilder
            ? (prod, variant) => onOpenBrandBuilder(prod.brand, prod, variant)
            : undefined
        }
      />

      {/* Hamper Customisation Modal */}
      {customizing && (
        <div
          className="fixed inset-0 z-50 bg-[#1E1B18]/45 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Customise ${customizing.name}`}
          onClick={() => setCustomizing(null)}
        >
          <div
            className="bg-[#FAF8F5] border border-[#E9DCCB] rounded-2xl max-w-2xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-white border-b border-[#E9DCCB] flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#755B49]">
                  Select Preferred Products
                </p>
                <h3 className="font-display text-2xl text-[#403027]">
                  {customizing.name}
                </h3>
                <p className="text-xs text-[#755B49] mt-0.5">
                  General everyday gifting only — no medical or skin-treatment claims. Indicative Indian MRPs.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCustomizing(null)}
                aria-label="Close customiser"
                className="p-1.5 rounded-lg text-[#755B49] hover:text-[#403027] hover:bg-[#F3ECE2]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-2.5">
              {INDIAN_SKINCARE_ITEMS.map((item) => {
                const checked = selectedItemIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    className={`w-full px-4 py-3 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors ${
                      checked
                        ? 'bg-[#F3ECE2] border-[#755B49]'
                        : 'bg-white border-[#E9DCCB] hover:border-[#B5A394]'
                    }`}
                  >
                    <span className="flex items-start gap-3 min-w-0">
                      <span
                        className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                          checked
                            ? 'bg-[#403027] border-[#403027] text-[#F8F3EC]'
                            : 'bg-white border-[#B5A394]'
                        }`}
                      >
                        {checked && <Check className="w-3 h-3" aria-hidden="true" />}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold text-[#403027]">
                          {item.brand} · {item.name}
                        </span>
                        <span className="block text-[11px] text-[#755B49]">
                          {item.type} · {item.size} · {item.note}
                        </span>
                      </span>
                    </span>
                    <span className="text-xs font-semibold text-[#403027] tabular-nums shrink-0">
                      {formatINR(item.samplePriceINR)}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="px-6 py-4 bg-white border-t border-[#E9DCCB] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs text-[#755B49]">
                <span className="font-semibold text-[#403027] tabular-nums">
                  {customItemsSelected.length} selected
                </span>{' '}
                · Includes {formatINR(customizing.packagingFeeINR)} keepsake box &amp; ribbon
                <span className="block text-base font-semibold text-[#403027] tabular-nums">
                  Est. Total: {formatINR(customGrandTotal)}
                </span>
              </div>
              <button
                type="button"
                disabled={customItemsSelected.length === 0}
                onClick={handleConfirmCustomHamper}
                className="px-5 py-2.5 text-xs font-medium text-[#F8F3EC] bg-[#403027] rounded-lg hover:bg-[#5A4437] disabled:opacity-50 transition-colors whitespace-nowrap"
              >
                Add Custom Hamper to Bag
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Keep reference clean for future use */}
      <span className="sr-only">{ALL_SKINCARE_HAMPERS.length} total skincare hampers</span>
    </div>
  );
};
