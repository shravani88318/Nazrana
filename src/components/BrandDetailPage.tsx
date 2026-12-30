import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Eye,
  Gift,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ApprovedSkincareBrand,
  BrandSlug,
  getBrandProfileBySlug,
  getCuratedHampersByBrand,
  getProductsByBrand,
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

interface BrandDetailPageProps {
  slug: BrandSlug;
  wishlist: string[];
  onBack: () => void;
  onSelectBrand: (slug: BrandSlug) => void;
  onToggleWishlist: (productId: string) => void;
  onAddBrandProductToCart: (product: SkincareProductItem, variant: SkincareVariantOption) => void;
  onAddHamperToCart: (hamper: HamperProduct) => void;
  onAddCustomSkincareCartItem: (item: CartItem) => void;
  onOpenBrandBuilder: (
    brand: ApprovedSkincareBrand,
    preloadItem?: SkincareProductItem,
    variant?: SkincareVariantOption
  ) => void;
}

export const BrandDetailPage: React.FC<BrandDetailPageProps> = ({
  slug,
  wishlist,
  onBack,
  onSelectBrand,
  onToggleWishlist,
  onAddBrandProductToCart,
  onAddHamperToCart,
  onAddCustomSkincareCartItem,
  onOpenBrandBuilder,
}) => {
  const [variantChoices, setVariantChoices] = useState<Record<string, string>>({});
  const [activeProduct, setActiveProduct] = useState<SkincareProductItem | null>(null);
  const [customizing, setCustomizing] = useState<IndianSkincareHamper | null>(null);
  const [selectedItemIds, setSelectedItemIds] = useState<string[]>([]);

  useEffect(() => {
    setActiveProduct(null);
    setCustomizing(null);
  }, [slug]);

  const brand = getBrandProfileBySlug(slug);

  const brandProducts = useMemo(
    () => (brand ? getProductsByBrand(brand.name) : []),
    [brand]
  );

  const brandHampers = useMemo(
    () => (brand ? getCuratedHampersByBrand(brand.name) : []),
    [brand]
  );

  if (!brand) {
    return (
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-20 text-center space-y-4">
        <p className="font-display text-3xl text-[#403027]">Brand not found</p>
        <button
          type="button"
          onClick={onBack}
          className="px-5 py-2.5 text-xs font-medium text-[#F8F3EC] bg-[#403027] rounded-lg hover:bg-[#5A4437]"
        >
          Back to Skincare &amp; Beauty
        </button>
      </div>
    );
  }

  const getActiveVariant = (item: SkincareProductItem): SkincareVariantOption => {
    const id = variantChoices[item.id];
    return item.variants.find((v) => v.id === id) ?? item.variants[0];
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

  const customItemsSelected = INDIAN_SKINCARE_ITEMS.filter((i) =>
    selectedItemIds.includes(i.id)
  );
  const customGrandTotal = customizing
    ? customItemsSelected.reduce((sum, i) => sum + i.samplePriceINR, 0) +
      customizing.packagingFeeINR
    : 0;

  const handleConfirmCustom = () => {
    if (!customizing || customItemsSelected.length === 0) return;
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
    setCustomizing(null);
  };

  return (
    <section className="bg-[#F8F3EC] min-h-[80vh] pb-20">
      {/* Top Breadcrumb + 7-Brand Switcher */}
      <div className="border-b border-[#E9DCCB] bg-[#F8F3EC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="self-start inline-flex items-center gap-2 text-xs font-medium text-[#755B49] hover:text-[#403027] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Skincare &amp; Beauty</span>
          </button>

          <div
            className="flex items-center gap-5 overflow-x-auto pb-1 sm:pb-0"
            role="tablist"
            aria-label="Switch beauty brand"
          >
            {SKINCARE_BRAND_PROFILES.map((item) => {
              const active = item.slug === slug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectBrand(item.slug)}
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

      {/* Brand Editorial Hero */}
      <div
        className="border-b border-[#E9DCCB]"
        style={{ backgroundColor: brand.surfaceHex }}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <div className="flex items-center gap-3">
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-display font-semibold tracking-wider bg-[#FFFDF9] border"
                style={{ color: brand.accentHex, borderColor: brand.borderHex }}
                aria-hidden="true"
              >
                {brand.monogram}
              </div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#755B49] font-medium">
                Shop by Brand · India Edit
              </p>
            </div>

            <div className="space-y-2">
              <h1 className="font-display text-4xl sm:text-5xl text-[#403027] leading-[1.08] [text-wrap:balance]">
                {brand.name}
              </h1>
              <p className="font-display italic text-lg text-[#755B49]">
                {brand.tagline}
              </p>
            </div>

            <p className="text-sm sm:text-base text-[#5C4639] leading-relaxed max-w-xl">
              {brand.editorialDescription}
            </p>

            <p className="text-xs text-[#755B49]">
              {brand.signatureFocus} · {brand.indiaAvailabilityNote}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="#brand-products"
                className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-medium text-[#F8F3EC] bg-[#403027] rounded-lg hover:bg-[#5A4437] transition-colors whitespace-nowrap"
              >
                Browse Products ({brandProducts.length})
              </a>
              <button
                type="button"
                onClick={() => onOpenBrandBuilder(brand.name)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#403027] bg-white/90 border border-[#E9DCCB] rounded-lg hover:bg-white hover:border-[#B5A394] transition-colors whitespace-nowrap"
              >
                <Gift className="w-3.5 h-3.5 text-[#755B49]" aria-hidden="true" />
                <span>Build a {brand.name} Hamper</span>
              </button>
            </div>

            <p className="text-[11px] text-[#755B49]/85 pt-1">
              Curated independently by NAZRANA using India-available essentials — not an official brand partnership.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="group aspect-[4/3] lg:aspect-auto lg:h-full w-full overflow-hidden rounded-2xl border border-[#E9DCCB] bg-white">
              <SkincareBrandCardVisual brand={brand} hero />
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div id="brand-products" className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-12 space-y-16">
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#E9DCCB] pb-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#755B49] font-medium">
                Genuine India-Available Essentials
              </p>
              <h2 className="font-display text-3xl text-[#403027]">
                {brand.name} Products
              </h2>
            </div>
            <p className="text-xs text-[#755B49] tabular-nums">
              {brandProducts.length} items · Indicative Indian MRPs
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {brandProducts.map((item) => {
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
                    <div className="absolute top-3 right-3 z-10">
                      <WishlistHeartButton
                        active={isWishlisted}
                        onToggle={() => onToggleWishlist(item.id)}
                        productName={`${item.brand} ${item.name}`}
                        size="md"
                      />
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col p-5 space-y-3">
                    <div className="space-y-1">
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#755B49]">
                        {item.brand} · {item.type}
                      </p>
                      <h3 className="text-lg font-semibold text-[#403027] leading-snug">
                        <button
                          type="button"
                          onClick={() => setActiveProduct(item)}
                          className="text-left hover:text-[#755B49] transition-colors"
                        >
                          {item.name}
                        </button>
                      </h3>
                      <p className="text-xs text-[#5C4639] leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    </div>

                    {/* Variant Selector */}
                    {item.variants.length > 0 && (
                      <div className="space-y-1.5">
                        <label
                          htmlFor={`variant-${item.id}`}
                          className="block text-[11px] font-medium text-[#755B49]"
                        >
                          Size / Variant
                        </label>
                        {item.variants.length > 1 ? (
                          <select
                            id={`variant-${item.id}`}
                            value={activeVariant.id}
                            onChange={(e) =>
                              setVariantChoices((prev) => ({
                                ...prev,
                                [item.id]: e.target.value,
                              }))
                            }
                            className="w-full px-3 py-2 text-xs bg-[#F8F3EC] border border-[#E9DCCB] rounded-lg text-[#403027] focus:outline-none focus:border-[#755B49]"
                          >
                            {item.variants.map((v) => (
                              <option key={v.id} value={v.id}>
                                {v.label} — {formatINR(v.samplePriceINR)}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <p className="text-xs text-[#403027] font-medium">
                            {activeVariant.label}
                          </p>
                        )}
                      </div>
                    )}

                    <div className="pt-3 mt-auto border-t border-[#E9DCCB]/75 space-y-3">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-lg font-semibold text-[#403027] tabular-nums">
                          {formatINR(activeVariant.samplePriceINR)}
                        </span>
                        <span className="text-[11px] text-[#755B49]">Indicative INR MRP</span>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => setActiveProduct(item)}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-medium text-[#403027] bg-white border border-[#E9DCCB] rounded-lg hover:bg-[#F3ECE2] transition-colors whitespace-nowrap"
                        >
                          <Eye className="w-3.5 h-3.5 text-[#755B49]" aria-hidden="true" />
                          <span>Details</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onAddBrandProductToCart(item, activeVariant)}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-medium text-[#F8F3EC] bg-[#403027] rounded-lg hover:bg-[#5A4437] transition-colors whitespace-nowrap"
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
        </div>

        {/* Curated Hampers for This Brand */}
        <div className="space-y-6 pt-10 border-t border-[#E9DCCB]">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#755B49] font-medium inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Curated Hampers by Brand</span>
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#403027]">
              Curated {brand.name} Hampers
            </h2>
            <p className="text-xs sm:text-sm text-[#755B49]">
              Thoughtfully assembled NAZRANA hamper concepts using genuine India-available {brand.name} products — not official brand gift sets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {brandHampers.map((hamper) => {
              const isWishlisted = wishlist.includes(hamper.id);
              return (
                <article
                  key={hamper.id}
                  className="group flex flex-col bg-[#FFFDF9] border border-[#E9DCCB] rounded-2xl overflow-hidden hover:border-[#D9B7B0] transition-all"
                >
                  <div className="relative aspect-[4/3] bg-[#FAF8F5] overflow-hidden">
                    <SkincareHamperVisual hamper={hamper} />
                    <div className="absolute top-3 right-3 z-10">
                      <WishlistHeartButton
                        active={isWishlisted}
                        onToggle={() => onToggleWishlist(hamper.id)}
                        productName={hamper.name}
                        size="sm"
                      />
                    </div>
                  </div>
                  <div className="flex-1 flex flex-col p-5 space-y-2.5">
                    <h3 className="font-display text-2xl text-[#403027] leading-snug">
                      {hamper.name}
                    </h3>
                    <p className="text-xs text-[#5C4639] leading-relaxed">
                      {hamper.description}
                    </p>
                    <ul className="text-[11px] text-[#5C4639] space-y-1">
                      {hamper.includes.map((line) => (
                        <li key={line} className="truncate">
                          · {line}
                        </li>
                      ))}
                    </ul>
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
                          onClick={() => onAddHamperToCart(hamper)}
                          className="inline-flex items-center gap-1.5 px-3 py-2 text-[11px] font-medium text-[#F8F3EC] bg-[#403027] rounded-lg hover:bg-[#5A4437] transition-colors whitespace-nowrap"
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
      </div>

      {/* Product Detail Modal */}
      <SkincareProductModal
        product={activeProduct}
        initialVariantId={activeProduct ? getActiveVariant(activeProduct).id : undefined}
        isWishlisted={activeProduct ? wishlist.includes(activeProduct.id) : false}
        onClose={() => setActiveProduct(null)}
        onToggleWishlist={onToggleWishlist}
        onAddToCart={onAddBrandProductToCart}
        onAddToBuilder={(prod, variant) => onOpenBrandBuilder(prod.brand, prod, variant)}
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
                  Customise {brand.name} Hamper Concept
                </p>
                <h3 className="font-display text-2xl text-[#403027]">{customizing.name}</h3>
                <p className="text-xs text-[#755B49] mt-0.5">
                  Mix products from {brand.name} or any approved brand. Indicative Indian MRPs.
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
                          {item.type} · {item.size}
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
                · Includes {formatINR(customizing.packagingFeeINR)} keepsake box
                <span className="block text-base font-semibold text-[#403027] tabular-nums">
                  Est. Total: {formatINR(customGrandTotal)}
                </span>
              </div>
              <button
                type="button"
                disabled={customItemsSelected.length === 0}
                onClick={handleConfirmCustom}
                className="px-5 py-2.5 text-xs font-medium text-[#F8F3EC] bg-[#403027] rounded-lg hover:bg-[#5A4437] disabled:opacity-50 transition-colors whitespace-nowrap"
              >
                Add Custom Hamper to Bag
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
