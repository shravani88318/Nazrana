import React, { useState } from 'react';
import { Check, ShoppingBag, Sparkles, X } from 'lucide-react';
import { formatINR } from '../lib/currency';
import { HamperProduct } from '../types/hamper';
import { SafeImage } from './SafeImage';
import { WishlistHeartButton } from './WishlistHeartButton';

interface ProductDetailModalProps {
  product: HamperProduct | null;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: HamperProduct, quantity: number, giftNote: string) => void;
  onCustomizeInBuilder?: (product: HamperProduct) => void;
  onClose: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onCustomizeInBuilder,
  onClose,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [giftNote, setGiftNote] = useState('');

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1E1B18]/45 backdrop-blur-[2px] flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
    >
      <div className="bg-[#FAF8F5] border border-[#E6DFD5] rounded-2xl max-w-4xl w-full overflow-hidden shadow-xl my-auto">
        <div className="grid md:grid-cols-2 items-stretch">
          <div className="bg-[#F2EDE6] relative min-h-[280px]">
            <SafeImage
              src={product.image}
              alt={product.name}
              fallbackTitle={product.name}
              className="w-full h-full object-cover"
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

          <div className="p-6 sm:p-8 flex flex-col justify-between bg-white">
            <div>
              <div className="flex items-start justify-between gap-4 mb-3">
                <p className="text-xs text-[#6B625B]">
                  {product.category} <span aria-hidden="true">·</span>{' '}
                  {product.inStock ? 'Ready to Dispatch' : 'Currently Out of Stock'}
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close product details"
                  className="p-1.5 rounded-lg text-[#6B625B] hover:text-[#1E1B18] hover:bg-[#F2EDE6] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <h2 id="pdp-title" className="font-display text-3xl text-[#1E1B18] mb-2">
                {product.name}
              </h2>
              <p className="text-lg font-semibold text-[#755B49] tabular-nums mb-4">
                {formatINR(product.priceINR ?? product.price)}
              </p>
              <p className="text-sm text-[#6B625B] leading-relaxed mb-6">{product.description}</p>

              <div className="border-t border-[#E6DFD5] pt-4 mb-5">
                <h3 className="text-xs uppercase tracking-[0.14em] text-[#9C7A47] font-medium mb-3">
                  Curated Inside This Hamper ({product.includes.length} items)
                </h3>
                <ul className="space-y-1.5 text-sm text-[#1E1B18]">
                  {product.includes.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#9C7A47] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {product.personalizable && (
                <div className="mb-5">
                  <label
                    htmlFor="pdp-gift-note"
                    className="block text-xs font-medium text-[#1E1B18] mb-1.5"
                  >
                    Complimentary Calligraphy Gift Note (optional)
                  </label>
                  <textarea
                    id="pdp-gift-note"
                    rows={2}
                    maxLength={240}
                    value={giftNote}
                    onChange={(e) => setGiftNote(e.target.value)}
                    placeholder="Write a personal message for the recipient..."
                    className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg focus:outline-none focus:border-[#9C7A47]"
                  />
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#E6DFD5]">
              <div className="inline-flex items-center border border-[#E6DFD5] rounded-lg bg-[#FAF8F5]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 py-2 text-sm text-[#1E1B18] hover:bg-[#F2EDE6] rounded-l-lg"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="px-3 text-sm font-semibold tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  className="px-3 py-2 text-sm text-[#1E1B18] hover:bg-[#F2EDE6] rounded-r-lg"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                disabled={!product.inStock}
                onClick={() => {
                  onAddToCart(product, quantity, giftNote.trim());
                  onClose();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#1E1B18] text-[#FAF8F5] text-sm font-medium rounded-lg hover:bg-[#35302B] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>
                  {product.inStock
                    ? `Add to Bag · ${formatINR((product.priceINR ?? product.price) * quantity)}`
                    : 'Out of Stock'}
                </span>
              </button>

              <WishlistHeartButton
                active={isWishlisted}
                onToggle={() => onToggleWishlist(product.id)}
                productName={product.name}
                size="lg"
              />
            </div>
            {onCustomizeInBuilder && (
              <button
                type="button"
                onClick={() => {
                  onCustomizeInBuilder(product);
                  onClose();
                }}
                className="mt-3 w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#FAF8F5] border border-[#E6DFD5] text-[#1E1B18] rounded-lg hover:border-[#9C7A47] transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#9C7A47]" />
                <span>Customise These Items in Hamper Builder</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
