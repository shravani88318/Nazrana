import React, { useEffect, useState } from 'react';
import { Gift, ShoppingBag, X } from 'lucide-react';
import {
  getBrandProfileByName,
  SkincareProductItem,
  SkincareVariantOption,
} from '../data/indianSkincareCatalog';
import { formatINR } from '../lib/currency';
import { SkincareProductImage } from './SkincareProductImage';
import { WishlistHeartButton } from './WishlistHeartButton';

interface SkincareProductModalProps {
  product: SkincareProductItem | null;
  initialVariantId?: string;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: SkincareProductItem, variant: SkincareVariantOption) => void;
  onAddToBuilder?: (product: SkincareProductItem, variant: SkincareVariantOption) => void;
}

export const SkincareProductModal: React.FC<SkincareProductModalProps> = ({
  product,
  initialVariantId,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToCart,
  onAddToBuilder,
}) => {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');

  useEffect(() => {
    if (!product) return;
    const match = initialVariantId
      ? product.variants.find((v) => v.id === initialVariantId)
      : undefined;
    setSelectedVariantId(match?.id ?? product.variants[0]?.id ?? '');
  }, [product, initialVariantId]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const brandProfile = getBrandProfileByName(product.brand);
  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1E1B18]/45 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`${product.brand} ${product.name}`}
      onClick={onClose}
    >
      <div
        className="bg-[#FFFDF9] border border-[#E9DCCB] rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative md:col-span-5 bg-[#FAF8F5] min-h-[260px] md:min-h-full overflow-hidden rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none">
          <SkincareProductImage
            src={activeVariant?.image ?? product.image}
            brand={product.brand}
            name={product.name}
            variantLabel={activeVariant?.label ?? product.size}
            packFormat={product.packFormat}
            toneHex={product.toneHex}
          />
          <div className="absolute top-3 right-3 z-10">
            <WishlistHeartButton
              active={isWishlisted}
              onToggle={() => onToggleWishlist(product.id)}
              productName={`${product.brand} ${product.name}`}
              size="md"
            />
          </div>
        </div>

        <div className="md:col-span-7 p-6 sm:p-7 flex flex-col gap-5">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#755B49]">
                {product.brand} · {product.type}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl text-[#403027] leading-tight">
                {product.name}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="p-1.5 rounded-lg text-[#755B49] hover:text-[#403027] hover:bg-[#F3ECE2] shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-baseline gap-3 pb-4 border-b border-[#E9DCCB]">
            <span className="text-2xl font-semibold text-[#403027] tabular-nums">
              {formatINR(activeVariant?.samplePriceINR ?? product.samplePriceINR)}
            </span>
            <span className="text-xs text-[#755B49]">
              {activeVariant?.size ?? product.size} · Indicative Indian MRP
            </span>
          </div>

          <p className="text-sm text-[#5C4639] leading-relaxed">{product.description}</p>

          {product.variants.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#403027]">
                Select Size / Variant
              </p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => {
                  const selected = variant.id === activeVariant?.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`px-3.5 py-2 text-xs rounded-lg border transition-colors whitespace-nowrap ${
                        selected
                          ? 'bg-[#403027] text-[#F8F3EC] border-[#403027] font-medium'
                          : 'bg-white text-[#403027] border-[#E9DCCB] hover:border-[#B5A394]'
                      }`}
                    >
                      {variant.label} · {formatINR(variant.samplePriceINR)}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {brandProfile && (
            <p className="text-[11px] text-[#755B49] leading-relaxed">
              {brandProfile.indiaAvailabilityNote}. Curated independently by NAZRANA — verify live batch MRP and stock before dispatch.
            </p>
          )}

          <div className="pt-2 mt-auto flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={() => {
                if (!activeVariant) return;
                onAddToCart(product, activeVariant);
                onClose();
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-medium text-[#F8F3EC] bg-[#403027] rounded-lg hover:bg-[#5A4437] transition-colors whitespace-nowrap"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span>Add to Cart</span>
            </button>

            {onAddToBuilder && (
              <button
                type="button"
                onClick={() => {
                  if (!activeVariant) return;
                  onAddToBuilder(product, activeVariant);
                  onClose();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-medium text-[#403027] bg-white border border-[#E9DCCB] rounded-lg hover:bg-[#F3ECE2] hover:border-[#B5A394] transition-colors whitespace-nowrap"
              >
                <Gift className="w-4 h-4 text-[#755B49]" aria-hidden="true" />
                <span>Add to Hamper Builder</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
