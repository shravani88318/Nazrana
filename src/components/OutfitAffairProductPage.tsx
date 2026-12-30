import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Gift,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Star,
  Zap,
} from 'lucide-react';
import { GIFT_RIBBONS, GIFT_WRAP_PAPERS } from '../data/catalog';
import { OUTFIT_ADD_ONS, OUTFIT_AFFAIR_PRODUCTS } from '../data/outfitAffairCatalog';
import { GREETING_CARD_DESIGNS } from '../data/personalization';
import { formatINR } from '../lib/currency';
import {
  CartItem,
  ClothingSize,
  ClothingTypeOption,
  GiftWrapPaperId,
  GreetingCardDesignId,
  OutfitHamperProduct,
  OutfitReview,
} from '../types/hamper';
import { HamperVisual } from './HamperVisual';
import { SafeImage } from './SafeImage';
import { WishlistHeartButton } from './WishlistHeartButton';

const REVIEWS_STORAGE_KEY = 'nazrana_outfit_reviews_v1';

function loadAllReviews(): OutfitReview[] {
  try {
    const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

interface OutfitAffairProductPageProps {
  product: OutfitHamperProduct;
  wishlist: string[];
  onBack: () => void;
  onSelectProduct: (product: OutfitHamperProduct) => void;
  onToggleWishlist: (productId: string) => void;
  onAddConfiguredToCart: (cartItem: CartItem, openCheckoutImmediately: boolean) => void;
}

export const OutfitAffairProductPage: React.FC<OutfitAffairProductPageProps> = ({
  product,
  wishlist,
  onBack,
  onSelectProduct,
  onToggleWishlist,
  onAddConfiguredToCart,
}) => {
  const firstAvailableSize =
    product.sizes?.find((s) => s.available)?.size ?? 'M';
  const firstAvailableColor =
    product.colors?.find((c) => c.available) ?? product.colors?.[0];

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedType, setSelectedType] = useState<ClothingTypeOption | undefined>(
    product.clothingTypes?.[0]
  );
  const [selectedSize, setSelectedSize] = useState<ClothingSize>(firstAvailableSize);
  const [secondSize, setSecondSize] = useState<ClothingSize>(firstAvailableSize);
  const [selectedColorId, setSelectedColorId] = useState<string>(
    firstAvailableColor?.id || ''
  );

  // Personalisation controls
  const [cardId, setCardId] = useState(GREETING_CARD_DESIGNS[0].id);
  const [personalMessage, setPersonalMessage] = useState('');
  const [wrapId, setWrapId] = useState(GIFT_WRAP_PAPERS[0].id);
  const [ribbonId, setRibbonId] = useState(GIFT_RIBBONS[0].id);
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);

  // Genuine user-submitted reviews (empty by default — zero fabricated reviews!)
  const [allReviews, setAllReviews] = useState<OutfitReview[]>(loadAllReviews);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  useEffect(() => {
    setActiveImageIdx(0);
    setSelectedType(product.clothingTypes?.[0]);
    setSelectedSize(product.sizes?.find((s) => s.available)?.size ?? 'M');
    setSecondSize(product.sizes?.find((s) => s.available)?.size ?? 'M');
    setSelectedColorId(product.colors?.find((c) => c.available)?.id || '');
    setSelectedAddOnIds([]);
    setPersonalMessage('');
    setQuantity(1);
    setShowReviewForm(false);
  }, [product.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const basePrice = product.priceINR ?? product.price;
  const selectedColor = product.colors?.find((c) => c.id === selectedColorId);
  const selectedCard =
    GREETING_CARD_DESIGNS.find((c) => c.id === cardId) ?? GREETING_CARD_DESIGNS[0];
  const selectedWrap =
    GIFT_WRAP_PAPERS.find((w) => w.id === wrapId) ?? GIFT_WRAP_PAPERS[0];
  const selectedRibbon =
    GIFT_RIBBONS.find((r) => r.id === ribbonId) ?? GIFT_RIBBONS[0];

  const chosenAddOns = useMemo(
    () => OUTFIT_ADD_ONS.filter((a) => selectedAddOnIds.includes(a.id)),
    [selectedAddOnIds]
  );

  const addOnsTotal = useMemo(
    () => chosenAddOns.reduce((sum, a) => sum + a.priceINR, 0),
    [chosenAddOns]
  );

  const unitTotalINR = basePrice + selectedWrap.fee + addOnsTotal;
  const grandTotalINR = unitTotalINR * quantity;

  const isWishlisted = wishlist.includes(product.id);
  const mrp = product.originalPriceINR;
  const savingsINR = mrp && mrp > basePrice ? mrp - basePrice : 0;

  const productReviews = useMemo(
    () => allReviews.filter((r) => r.productId === product.id),
    [allReviews, product.id]
  );

  const avgRating = useMemo(() => {
    if (productReviews.length === 0) return 0;
    return (
      productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length
    );
  }, [productReviews]);

  const relatedProducts = useMemo(
    () => OUTFIT_AFFAIR_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3),
    [product.id]
  );

  const toggleAddOn = (id: string) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const buildCartItem = (): CartItem => {
    const parts: string[] = [];
    if (product.hasClothing) {
      if (selectedType) parts.push(selectedType);
      if (product.isCoupleSet) {
        parts.push(`Sizes ${selectedSize} & ${secondSize}`);
      } else {
        parts.push(`Size ${selectedSize}`);
      }
      if (selectedColor) parts.push(selectedColor.name);
    }
    if (chosenAddOns.length > 0) {
      parts.push(`+${chosenAddOns.length} add-on${chosenAddOns.length > 1 ? 's' : ''}`);
    }

    return {
      id: `oa-${product.id}-${selectedSize}-${secondSize}-${selectedColorId}-${wrapId}-${chosenAddOns.map((a) => a.id).join('-')}-${Date.now()}`,
      type: 'ready',
      productId: product.id,
      name: product.name,
      subtitle: parts.length > 0 ? parts.join(' · ') : product.subtitle,
      image: product.image,
      unitPrice: unitTotalINR,
      priceINR: unitTotalINR,
      quantity,
      giftNote: personalMessage.trim(),
      outfitOptions: {
        size: product.hasClothing ? selectedSize : undefined,
        secondSize: product.isCoupleSet ? secondSize : undefined,
        colorName: product.hasClothing ? selectedColor?.name : undefined,
        colorHex: product.hasClothing ? selectedColor?.hex : undefined,
        clothingType: product.hasClothing ? selectedType : undefined,
        greetingCardName: selectedCard.name,
        personalMessage: personalMessage.trim(),
        wrappingPaperName: selectedWrap.name,
        wrappingFeeINR: selectedWrap.fee,
        ribbonColorName: selectedRibbon.name,
        ribbonHex: selectedRibbon.hex,
        addOns: chosenAddOns.map((a) => ({
          id: a.id,
          label: a.label,
          priceINR: a.priceINR,
        })),
      },
    };
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    const author = reviewAuthor.trim();
    const comment = reviewComment.trim();
    if (!author || !comment) return;
    const entry: OutfitReview = {
      id: `rev-${Date.now()}`,
      productId: product.id,
      authorName: author,
      rating: reviewRating,
      comment,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };
    const next = [entry, ...allReviews];
    setAllReviews(next);
    try {
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage failure
    }
    setReviewAuthor('');
    setReviewRating(5);
    setReviewComment('');
    setShowReviewForm(false);
  };

  const galleryImages = product.images.filter(Boolean);
  const activeSrc = galleryImages[activeImageIdx] || product.image;

  return (
    <section className="bg-[#F8F3EC] min-h-[80vh] pb-20">
      {/* Breadcrumb Bar */}
      <div className="border-b border-[#E9DCCB] bg-[#F8F3EC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#755B49] hover:text-[#403027] transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to The Outfit Affair</span>
          </button>

          <span className="text-[11px] uppercase tracking-[0.16em] text-[#B5A394] truncate">
            The Outfit Affair · Concept {product.conceptCode}
          </span>
        </div>
      </div>

      {/* Main Split Product Module */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT: Multi-Image Sticky Gallery */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-4">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#E9DCCB] bg-[#EFE8DD]">
              <HamperVisual
                product={{ ...product, image: activeSrc }}
                alt={`${product.name}${activeSrc ? ` — view ${activeImageIdx + 1}` : ''}`}
                className="w-full h-full object-cover transition-all duration-300"
              />
              <div className="absolute top-3.5 right-3.5 z-10">
                <WishlistHeartButton
                  active={isWishlisted}
                  onToggle={() => onToggleWishlist(product.id)}
                  productName={product.name}
                  size="lg"
                />
              </div>
            </div>

            {galleryImages.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {galleryImages.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`View image ${idx + 1} of ${product.name}`}
                    className={`relative aspect-[4/3] rounded-xl overflow-hidden border transition-all ${
                      activeImageIdx === idx
                        ? 'border-[#403027] ring-1 ring-[#403027]'
                        : 'border-[#E9DCCB] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <SafeImage
                      src={img}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: Contiguous Purchase & Customisation Module */}
          <div className="lg:col-span-6 bg-[#FFFDF9] border border-[#E9DCCB] rounded-2xl p-6 sm:p-8 space-y-6">
            {/* Title, Price, Stock, Rating Summary */}
            <div className="space-y-3 border-b border-[#E9DCCB] pb-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em] text-[#755B49]">
                <span>
                  {product.audienceTag} · {product.category}
                </span>
                <span className="font-medium text-[#403027]">
                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl text-[#403027] leading-tight">
                {product.name}
              </h1>

              <p className="text-sm text-[#755B49] leading-relaxed">
                {product.description}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <div className="flex items-baseline gap-2.5">
                  <span className="text-2xl font-semibold text-[#403027] tabular-nums">
                    {formatINR(unitTotalINR)}
                  </span>
                  {mrp && mrp > basePrice && (
                    <span className="text-sm text-[#B5A394] line-through tabular-nums">
                      {formatINR(mrp + selectedWrap.fee + addOnsTotal)}
                    </span>
                  )}
                  {savingsINR > 0 && (
                    <span className="text-xs font-medium text-[#755B49] tabular-nums">
                      Save {formatINR(savingsINR)}
                    </span>
                  )}
                </div>

                <a
                  href="#oa-reviews-section"
                  className="inline-flex items-center gap-1.5 text-xs text-[#755B49] hover:text-[#403027]"
                >
                  <Star
                    className={`w-3.5 h-3.5 ${
                      productReviews.length > 0
                        ? 'text-[#B5925B] fill-[#B5925B]'
                        : 'text-[#B5A394]'
                    }`}
                    aria-hidden="true"
                  />
                  {productReviews.length > 0 ? (
                    <span className="tabular-nums">
                      {avgRating.toFixed(1)} ({productReviews.length})
                    </span>
                  ) : (
                    <span>No reviews yet</span>
                  )}
                </a>
              </div>
              <p className="text-[11px] text-[#755B49]/85">{product.dispatchNote}</p>
            </div>

            {/* Clothing Selection Options */}
            {product.hasClothing && (
              <div className="space-y-5 border-b border-[#E9DCCB] pb-6">
                {/* Clothing Type */}
                {product.clothingTypes && product.clothingTypes.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-[#403027]">
                      Clothing Type:{' '}
                      <span className="font-normal text-[#755B49]">{selectedType}</span>
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {product.clothingTypes.map((type) => {
                        const active = selectedType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setSelectedType(type)}
                            className={`px-3.5 py-1.5 text-xs rounded-lg border transition-colors whitespace-nowrap ${
                              active
                                ? 'bg-[#403027] text-[#F8F3EC] border-[#403027] font-medium'
                                : 'bg-[#FAF8F5] text-[#403027] border-[#E9DCCB] hover:border-[#B5A394]'
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Colour Swatches */}
                {product.colors && product.colors.length > 0 && (
                  <div className="space-y-2.5">
                    <p className="text-xs font-medium text-[#403027]">
                      Colour:{' '}
                      <span className="font-normal text-[#755B49]">
                        {selectedColor?.name}
                      </span>
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                      {product.colors.map((swatch) => {
                        const active = swatch.id === selectedColorId;
                        return (
                          <button
                            key={swatch.id}
                            type="button"
                            disabled={!swatch.available}
                            onClick={() => setSelectedColorId(swatch.id)}
                            aria-label={`${swatch.name}${!swatch.available ? ' (Unavailable)' : ''}`}
                            title={swatch.name}
                            className={`relative w-9 h-9 rounded-full border transition-all disabled:opacity-35 disabled:cursor-not-allowed ${
                              active
                                ? 'ring-2 ring-offset-2 ring-[#403027] border-[#403027]/30'
                                : 'border-[#403027]/25 hover:scale-105'
                            }`}
                            style={{ backgroundColor: swatch.hex }}
                          >
                            {active && (
                              <span className="sr-only">Selected</span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Clothing Sizes (with unavailable disabled) */}
                {product.sizes && (
                  <div className="space-y-2.5">
                    <p className="text-xs font-medium text-[#403027]">
                      {product.isCoupleSet ? 'Partner 1 Size: ' : 'Select Size: '}
                      <span className="font-normal text-[#755B49]">{selectedSize}</span>
                    </p>
                    <div className="grid grid-cols-6 gap-2">
                      {product.sizes.map((s) => {
                        const active = selectedSize === s.size;
                        return (
                          <button
                            key={s.size}
                            type="button"
                            disabled={!s.available}
                            onClick={() => setSelectedSize(s.size)}
                            aria-label={`Size ${s.size}${!s.available ? ' (Out of stock)' : ''}`}
                            className={`h-10 rounded-lg border text-xs font-medium transition-colors ${
                              !s.available
                                ? 'bg-[#F3ECE2]/60 text-[#B5A394] border-[#E9DCCB] line-through cursor-not-allowed'
                                : active
                                  ? 'bg-[#403027] text-[#F8F3EC] border-[#403027]'
                                  : 'bg-[#FAF8F5] text-[#403027] border-[#E9DCCB] hover:border-[#755B49]'
                            }`}
                          >
                            {s.size}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {product.isCoupleSet && product.sizes && (
                  <div className="space-y-2.5">
                    <p className="text-xs font-medium text-[#403027]">
                      Partner 2 Size:{' '}
                      <span className="font-normal text-[#755B49]">{secondSize}</span>
                    </p>
                    <div className="grid grid-cols-6 gap-2">
                      {product.sizes.map((s) => {
                        const active = secondSize === s.size;
                        return (
                          <button
                            key={`p2-${s.size}`}
                            type="button"
                            disabled={!s.available}
                            onClick={() => setSecondSize(s.size)}
                            aria-label={`Partner 2 Size ${s.size}${!s.available ? ' (Out of stock)' : ''}`}
                            className={`h-10 rounded-lg border text-xs font-medium transition-colors ${
                              !s.available
                                ? 'bg-[#F3ECE2]/60 text-[#B5A394] border-[#E9DCCB] line-through cursor-not-allowed'
                                : active
                                  ? 'bg-[#403027] text-[#F8F3EC] border-[#403027]'
                                  : 'bg-[#FAF8F5] text-[#403027] border-[#E9DCCB] hover:border-[#755B49]'
                            }`}
                          >
                            {s.size}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Personalisation & Wrapping Options */}
            <div className="space-y-5 border-b border-[#E9DCCB] pb-6">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#755B49]" aria-hidden="true" />
                <h2 className="text-xs uppercase tracking-[0.16em] font-semibold text-[#403027]">
                  Personalise Your Hamper
                </h2>
              </div>

              {/* Greeting Card */}
              <div className="space-y-1.5">
                <label
                  htmlFor="oa-card-select"
                  className="block text-xs font-medium text-[#403027]"
                >
                  Choose a Greeting Card
                </label>
                <select
                  id="oa-card-select"
                  value={cardId}
                  onChange={(e) => setCardId(e.target.value as GreetingCardDesignId)}
                  className="w-full h-10 px-3 text-xs text-[#403027] bg-[#FAF8F5] border border-[#E9DCCB] rounded-lg focus:outline-none focus:border-[#755B49]"
                >
                  {GREETING_CARD_DESIGNS.map((card) => (
                    <option key={card.id} value={card.id}>
                      {card.name} — Included
                    </option>
                  ))}
                </select>
              </div>

              {/* Personal Message */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="oa-personal-message"
                    className="text-xs font-medium text-[#403027]"
                  >
                    Personalised Message (optional)
                  </label>
                  <span className="text-[11px] text-[#755B49] tabular-nums">
                    {personalMessage.length}/250
                  </span>
                </div>
                <textarea
                  id="oa-personal-message"
                  rows={2}
                  maxLength={250}
                  value={personalMessage}
                  onChange={(e) => setPersonalMessage(e.target.value)}
                  placeholder="Write a warm note to be tucked inside the hamper..."
                  className="w-full px-3 py-2 text-xs text-[#403027] bg-[#FAF8F5] border border-[#E9DCCB] rounded-lg focus:outline-none focus:border-[#755B49]"
                />
              </div>

              {/* Wrapping Paper */}
              <div className="space-y-1.5">
                <label
                  htmlFor="oa-wrap-select"
                  className="block text-xs font-medium text-[#403027]"
                >
                  Wrapping Paper
                </label>
                <select
                  id="oa-wrap-select"
                  value={wrapId}
                  onChange={(e) => setWrapId(e.target.value as GiftWrapPaperId)}
                  className="w-full h-10 px-3 text-xs text-[#403027] bg-[#FAF8F5] border border-[#E9DCCB] rounded-lg focus:outline-none focus:border-[#755B49]"
                >
                  {GIFT_WRAP_PAPERS.map((paper) => (
                    <option key={paper.id} value={paper.id}>
                      {paper.name}{' '}
                      {paper.fee > 0 ? `(+${formatINR(paper.fee)})` : '— Complimentary'}
                    </option>
                  ))}
                </select>
              </div>

              {/* Ribbon Colour */}
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#403027]">
                  Ribbon Colour:{' '}
                  <span className="font-normal text-[#755B49]">{selectedRibbon.name}</span>
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  {GIFT_RIBBONS.map((ribbon) => {
                    const active = ribbon.id === ribbonId;
                    return (
                      <button
                        key={ribbon.id}
                        type="button"
                        onClick={() => setRibbonId(ribbon.id)}
                        title={ribbon.name}
                        aria-label={ribbon.name}
                        className={`w-8 h-8 rounded-full border transition-all ${
                          active
                            ? 'ring-2 ring-offset-2 ring-[#403027] border-[#403027]/30'
                            : 'border-[#403027]/20 hover:scale-105'
                        }`}
                        style={{ backgroundColor: ribbon.hex }}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Optional Add-Ons (Live Price Updates) */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-[#403027]">
                    Add Extras (Chocolates, Flowers &amp; Accessories)
                  </p>
                  {addOnsTotal > 0 && (
                    <span className="text-[11px] font-medium text-[#755B49] tabular-nums">
                      +{formatINR(addOnsTotal)}
                    </span>
                  )}
                </div>

                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {OUTFIT_ADD_ONS.map((addon) => {
                    const checked = selectedAddOnIds.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddOn(addon.id)}
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors ${
                          checked
                            ? 'bg-[#F3ECE2] border-[#755B49]'
                            : 'bg-[#FAF8F5] border-[#E9DCCB] hover:border-[#B5A394]'
                        }`}
                      >
                        <span className="flex items-start gap-2.5 min-w-0">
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
                            <span className="block text-xs font-medium text-[#403027] truncate">
                              {addon.label}
                            </span>
                            <span className="block text-[11px] text-[#755B49] truncate">
                              {addon.category} · {addon.description}
                            </span>
                          </span>
                        </span>
                        <span className="text-xs font-semibold text-[#403027] tabular-nums shrink-0">
                          +{formatINR(addon.priceINR)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Live Price Breakdown & Purchase CTAs */}
            <div className="space-y-4">
              <div className="bg-[#FAF8F5] border border-[#E9DCCB] rounded-xl p-4 space-y-1.5 text-xs">
                <div className="flex justify-between text-[#755B49]">
                  <span>Base Hamper</span>
                  <span className="tabular-nums">{formatINR(basePrice)}</span>
                </div>
                {selectedWrap.fee > 0 && (
                  <div className="flex justify-between text-[#755B49]">
                    <span>Wrapping ({selectedWrap.name})</span>
                    <span className="tabular-nums">+{formatINR(selectedWrap.fee)}</span>
                  </div>
                )}
                {addOnsTotal > 0 && (
                  <div className="flex justify-between text-[#755B49]">
                    <span>Extras ({chosenAddOns.length})</span>
                    <span className="tabular-nums">+{formatINR(addOnsTotal)}</span>
                  </div>
                )}
                <div className="flex justify-between pt-2 border-t border-[#E9DCCB] text-sm font-semibold text-[#403027]">
                  <span>Total ({quantity} {quantity === 1 ? 'box' : 'boxes'})</span>
                  <span className="tabular-nums">{formatINR(grandTotalINR)}</span>
                </div>
              </div>

              <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
                <div className="inline-flex items-center border border-[#E9DCCB] rounded-lg bg-[#FAF8F5] shrink-0">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-9 h-11 flex items-center justify-center text-[#755B49] hover:text-[#403027]"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center text-xs font-semibold tabular-nums text-[#403027]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    className="w-9 h-11 flex items-center justify-center text-[#755B49] hover:text-[#403027]"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={!product.inStock}
                  onClick={() => onAddConfiguredToCart(buildCartItem(), false)}
                  className="flex-1 h-11 inline-flex items-center justify-center gap-2 px-4 text-xs font-medium text-[#403027] bg-white border border-[#403027] rounded-lg hover:bg-[#F3ECE2] disabled:opacity-50 transition-colors whitespace-nowrap"
                >
                  <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add to Cart</span>
                </button>

                <button
                  type="button"
                  disabled={!product.inStock}
                  onClick={() => onAddConfiguredToCart(buildCartItem(), true)}
                  className="flex-1 h-11 inline-flex items-center justify-center gap-2 px-4 text-xs font-medium text-[#F8F3EC] bg-[#403027] rounded-lg hover:bg-[#5A4437] disabled:opacity-50 transition-colors whitespace-nowrap"
                >
                  <Zap className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Buy Now</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Included Items + Honest Reviews */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* What's Inside */}
          <div className="lg:col-span-5 bg-[#FFFDF9] border border-[#E9DCCB] rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2">
              <Gift className="w-4 h-4 text-[#755B49]" aria-hidden="true" />
              <h2 className="font-display text-2xl text-[#403027]">
                Inside This Hamper
              </h2>
            </div>

            <ul className="divide-y divide-[#E9DCCB]/70">
              {product.includedDetails.map((row) => (
                <li key={row.item} className="py-3 flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#755B49] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-[#403027]">{row.item}</p>
                    {row.note && (
                      <p className="text-xs text-[#755B49] mt-0.5">{row.note}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Ratings & Reviews (Zero Fake Reviews!) */}
          <div
            id="oa-reviews-section"
            className="lg:col-span-7 bg-[#FFFDF9] border border-[#E9DCCB] rounded-2xl p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E9DCCB] pb-4">
              <div>
                <h2 className="font-display text-2xl text-[#403027]">
                  Customer Ratings &amp; Reviews
                </h2>
                <p className="text-xs text-[#755B49] mt-0.5">
                  {productReviews.length > 0
                    ? `${avgRating.toFixed(1)} out of 5 based on ${productReviews.length} verified browser ${productReviews.length === 1 ? 'review' : 'reviews'}`
                    : 'No customer reviews yet—we never show fabricated ratings.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowReviewForm((prev) => !prev)}
                className="px-4 py-2 text-xs font-medium text-[#403027] bg-[#F3ECE2] rounded-lg hover:bg-[#E9DCCB] transition-colors whitespace-nowrap"
              >
                {showReviewForm ? 'Cancel' : 'Write a Review'}
              </button>
            </div>

            {showReviewForm && (
              <form
                onSubmit={handleSubmitReview}
                className="bg-[#FAF8F5] border border-[#E9DCCB] rounded-xl p-4 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  <input
                    type="text"
                    required
                    maxLength={60}
                    value={reviewAuthor}
                    onChange={(e) => setReviewAuthor(e.target.value)}
                    placeholder="Your name"
                    className="flex-1 h-9 px-3 text-xs bg-white border border-[#E9DCCB] rounded-lg focus:outline-none focus:border-[#755B49]"
                  />
                  <div className="flex items-center gap-1" aria-label="Choose rating">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setReviewRating(star)}
                        aria-label={`${star} star${star > 1 ? 's' : ''}`}
                        className="p-0.5"
                      >
                        <Star
                          className={`w-4 h-4 ${
                            star <= reviewRating
                              ? 'text-[#B5925B] fill-[#B5925B]'
                              : 'text-[#D3C7B8]'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  required
                  rows={3}
                  maxLength={400}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Share your honest thoughts on this hamper..."
                  className="w-full px-3 py-2 text-xs bg-white border border-[#E9DCCB] rounded-lg focus:outline-none focus:border-[#755B49]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-medium text-[#F8F3EC] bg-[#403027] rounded-lg hover:bg-[#5A4437] transition-colors"
                >
                  Submit Review
                </button>
              </form>
            )}

            {productReviews.length === 0 ? (
              <div className="py-10 text-center space-y-2">
                <p className="text-sm font-medium text-[#403027]">
                  Be the first to review {product.name}
                </p>
                <p className="text-xs text-[#755B49]">
                  Reviews appear here as soon as real customers share feedback.
                </p>
              </div>
            ) : (
              <ul className="space-y-4">
                {productReviews.map((rev) => (
                  <li
                    key={rev.id}
                    className="border-b border-[#E9DCCB]/70 pb-4 last:border-b-0 last:pb-0 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#403027]">
                        {rev.authorName}
                      </span>
                      <span className="text-[11px] text-[#755B49]">{rev.createdAt}</span>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className={`w-3 h-3 ${
                            n <= rev.rating
                              ? 'text-[#B5925B] fill-[#B5925B]'
                              : 'text-[#E9DCCB]'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-[#5C4639] leading-relaxed">{rev.comment}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* More from The Outfit Affair */}
        <div className="mt-16 space-y-6">
          <h2 className="font-display text-3xl text-[#403027]">
            More from The Outfit Affair
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProducts.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => {
                  onSelectProduct(rel);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group text-left bg-[#FFFDF9] border border-[#E9DCCB] rounded-2xl overflow-hidden hover:border-[#D9B7B0] transition-all"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#EFE8DD]">
                  <HamperVisual
                    product={rel}
                    alt={rel.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-4 space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.12em] text-[#755B49]">
                    {rel.audienceTag}
                  </p>
                  <p className="font-display text-xl text-[#403027]">{rel.name}</p>
                  <p className="text-xs font-semibold text-[#755B49] tabular-nums">
                    {formatINR(rel.priceINR ?? rel.price)}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
