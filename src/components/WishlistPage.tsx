import React, { useMemo } from 'react';
import {
  ArrowRight,
  Cloud,
  Heart,
  ShoppingBag,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { User } from 'firebase/auth';
import { formatINR } from '../lib/currency';
import { ResolvedWishlistItem, resolveWishlistItems } from '../lib/wishlist';
import { AudienceProductItem, BuilderItem, HamperProduct } from '../types/hamper';
import { HamperVisual } from './HamperVisual';
import { SafeImage } from './SafeImage';
import { WishlistHeartButton } from './WishlistHeartButton';

interface WishlistPageProps {
  wishlistIds: string[];
  products: HamperProduct[];
  user: User | null;
  onToggleWishlist: (productId: string) => void;
  onClearWishlist: () => void;
  onAddHamperToCart: (product: HamperProduct) => void;
  onAddIndividualToCart: (item: AudienceProductItem) => void;
  onAddBuilderItemToCart: (item: BuilderItem) => void;
  onMoveAllToCart: (items: ResolvedWishlistItem[]) => void;
  onSelectProduct: (product: HamperProduct) => void;
  onExploreCollections: () => void;
  onOpenAuth: () => void;
}

export const WishlistPage: React.FC<WishlistPageProps> = ({
  wishlistIds,
  products,
  user,
  onToggleWishlist,
  onClearWishlist,
  onAddHamperToCart,
  onAddIndividualToCart,
  onAddBuilderItemToCart,
  onMoveAllToCart,
  onSelectProduct,
  onExploreCollections,
  onOpenAuth,
}) => {
  const items = useMemo(
    () => resolveWishlistItems(wishlistIds, products),
    [wishlistIds, products]
  );

  const inStockItems = useMemo(() => items.filter((i) => i.inStock), [items]);
  const totalValueINR = useMemo(
    () => items.reduce((sum, i) => sum + i.priceINR, 0),
    [items]
  );

  const handleAddSingle = (item: ResolvedWishlistItem) => {
    if (!item.inStock) return;
    if (item.sourceHamper) {
      onAddHamperToCart(item.sourceHamper);
    } else if (item.sourceIndividual) {
      onAddIndividualToCart(item.sourceIndividual);
    } else if (item.sourceBuilderItem) {
      onAddBuilderItemToCart(item.sourceBuilderItem);
    }
  };

  const isSignedIn = Boolean(user && user.emailVerified);

  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-8 mb-8 border-b border-[#E9DCCB]">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#755B49] font-medium mb-2">
            Saved Favourites · NAZRANA
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-[#403027] flex items-center gap-3 flex-wrap">
            <span>My Wishlist</span>
            <Heart
              className="w-7 h-7 sm:w-8 sm:h-8 text-[#FF0000] fill-[#FF0000] shrink-0"
              aria-hidden="true"
            />
          </h1>
          <p className="text-sm text-[#755B49] mt-2 tabular-nums">
            {items.length === 0
              ? 'No saved gifts yet'
              : `${items.length} saved ${items.length === 1 ? 'product' : 'products'}${
                  totalValueINR > 0 ? ` · Total value ${formatINR(totalValueINR)}` : ''
                }`}
          </p>
        </div>

        {items.length > 0 && (
          <div className="flex flex-wrap items-center gap-2.5">
            {items.length > 1 && (
              <button
                type="button"
                onClick={onClearWishlist}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#755B49] bg-white border border-[#E9DCCB] rounded-lg hover:text-[#403027] hover:border-[#B5A394] transition-colors whitespace-nowrap"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Clear All</span>
              </button>
            )}
            <button
              type="button"
              disabled={inStockItems.length === 0}
              onClick={() => onMoveAllToCart(inStockItems)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-[#403027] text-[#F8F3EC] rounded-lg hover:bg-[#5A4437] disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap shadow-xs"
            >
              <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                Move All to Cart ({inStockItems.length})
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Soft Guest Sync Banner */}
      {!isSignedIn && items.length > 0 && (
        <div className="mb-8 rounded-2xl bg-[#E9DCCB]/45 border border-[#E9DCCB] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-white border border-[#E9DCCB] flex items-center justify-center shrink-0">
              <Cloud className="w-4 h-4 text-[#755B49]" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-medium text-[#403027]">
                Your wishlist is saved on this device
              </p>
              <p className="text-xs text-[#755B49]">
                Sign in to merge and sync your saved gifts across all your devices.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenAuth}
            className="px-4 py-2 text-xs font-medium bg-white border border-[#B5A394] text-[#403027] rounded-lg hover:bg-[#F8F3EC] transition-colors whitespace-nowrap self-start sm:self-center"
          >
            Sign In &amp; Sync
          </button>
        </div>
      )}

      {/* Empty State */}
      {items.length === 0 ? (
        <div className="bg-white border border-[#E9DCCB] rounded-3xl px-6 py-16 sm:py-20 text-center max-w-2xl mx-auto shadow-xs">
          {/* Elegant Custom Heart Illustration */}
          <div className="relative mx-auto w-32 h-32 mb-7 flex items-center justify-center">
            <svg
              viewBox="0 0 140 140"
              className="w-full h-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle cx="70" cy="70" r="62" fill="#F8F3EC" />
              <circle
                cx="70"
                cy="70"
                r="52"
                stroke="#E9DCCB"
                strokeWidth="1.5"
                strokeDasharray="4 5"
              />
              {/* Soft tilted back heart */}
              <path
                d="M70 101C70 101 38 82.5 34 61.5C31.5 48.2 41.2 38 53 38C60.5 38 66.2 42.2 70 48C73.8 42.2 79.5 38 87 38C98.8 38 108.5 48.2 106 61.5C102 82.5 70 101 70 101Z"
                fill="#D9B7B0"
                fillOpacity="0.28"
                transform="rotate(-6 70 70)"
              />
              {/* Primary delicate heart */}
              <path
                d="M70 98C70 98 40 80.5 36.5 61C34.2 48.8 43 40 53.8 40C60.8 40 66.4 43.9 70 49.4C73.6 43.9 79.2 40 86.2 40C97 40 105.8 48.8 103.5 61C100 80.5 70 98 70 98Z"
                fill="#FFFFFF"
                stroke="#B5A394"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              {/* Delicate ribbon accent line */}
              <path
                d="M52 60C51.5 55.2 55 51.5 59.5 51"
                stroke="#D9B7B0"
                strokeWidth="2"
                strokeLinecap="round"
              />
              {/* Tiny focal red spark heart */}
              <path
                d="M106 39C106 39 98.5 34.4 97.6 29.8C97 26.7 99.3 24.5 102 24.5C103.8 24.5 105.1 25.5 106 26.9C106.9 25.5 108.2 24.5 110 24.5C112.7 24.5 115 26.7 114.4 29.8C113.5 34.4 106 39 106 39Z"
                fill="#FF0000"
              />
              {/* Small gold sparkles */}
              <circle cx="34" cy="34" r="2.2" fill="#D9B7B0" />
              <circle cx="111" cy="96" r="2" fill="#B5A394" fillOpacity="0.65" />
              <circle cx="29" cy="88" r="1.5" fill="#B5A394" fillOpacity="0.55" />
            </svg>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl text-[#403027] mb-3">
            Your wishlist is waiting for a little love!
          </h2>
          <p className="text-sm text-[#755B49] leading-relaxed max-w-md mx-auto mb-8">
            Save the gifts you adore and come back to them whenever you like.
          </p>

          <button
            type="button"
            onClick={onExploreCollections}
            className="inline-flex items-center gap-2 px-7 py-3 bg-[#403027] text-[#F8F3EC] text-sm font-medium rounded-lg hover:bg-[#5A4437] transition-colors shadow-xs"
          >
            <span>Explore Collections</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          {!isSignedIn && (
            <p className="text-xs text-[#755B49]/85 mt-6">
              Already have saved favourites in your account?{' '}
              <button
                type="button"
                onClick={onOpenAuth}
                className="text-[#403027] font-medium underline underline-offset-2 hover:text-[#755B49]"
              >
                Sign in
              </button>
            </p>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map((item) => (
            <article
              key={item.id}
              className="group bg-white border border-[#E9DCCB] rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              {/* Product Media + Top-Right Red Heart */}
              <div className="relative aspect-[4/3] bg-[#F8F3EC] overflow-hidden">
                {item.image ? (
                  item.sourceHamper ? (
                    <button
                      type="button"
                      onClick={() => onSelectProduct(item.sourceHamper!)}
                      className="w-full h-full block"
                      aria-label={`View details for ${item.name}`}
                    >
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        fallbackTitle={item.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    </button>
                  ) : (
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      fallbackTitle={item.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  )
                ) : item.sourceHamper ? (
                  <button
                    type="button"
                    onClick={() => onSelectProduct(item.sourceHamper!)}
                    className="w-full h-full block"
                    aria-label={`View details for ${item.name}`}
                  >
                    <HamperVisual
                      product={item.sourceHamper}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F8F3EC] to-[#E9DCCB]/70">
                    <div
                      className="w-12 h-12 rounded-full border border-black/10 shadow-inner mb-3 flex items-center justify-center"
                      style={{ backgroundColor: item.toneHex || '#D9B7B0' }}
                    >
                      <Sparkles className="w-5 h-5 text-white/90" aria-hidden="true" />
                    </div>
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#755B49] font-medium">
                      Custom Hamper Item
                    </span>
                  </div>
                )}

                <div className="absolute top-3 right-3 z-10">
                  <WishlistHeartButton
                    active={true}
                    onToggle={() => onToggleWishlist(item.id)}
                    productName={item.name}
                    size="md"
                  />
                </div>
              </div>

              {/* Card Details */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] text-[#755B49] mb-1 truncate">
                    {item.category}
                    {item.audienceLabel && (
                      <>
                        <span aria-hidden="true"> · </span>
                        <span className="text-[#403027]/80 font-medium">
                          {item.audienceLabel}
                        </span>
                      </>
                    )}
                    {item.isTraditional && (
                      <>
                        <span aria-hidden="true"> · </span>
                        <span className="text-[#8E692C] font-medium">Traditional</span>
                      </>
                    )}
                  </p>

                  {item.sourceHamper ? (
                    <button
                      type="button"
                      onClick={() => onSelectProduct(item.sourceHamper!)}
                      className="text-left block w-full"
                    >
                      <h2 className="font-display text-2xl text-[#403027] leading-snug mb-1 group-hover:text-[#755B49] transition-colors">
                        {item.name}
                      </h2>
                    </button>
                  ) : (
                    <h2 className="font-display text-2xl text-[#403027] leading-snug mb-1">
                      {item.name}
                    </h2>
                  )}

                  <p className="text-xs text-[#755B49] line-clamp-2 mb-4">
                    {item.subtitle}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-[#E9DCCB]/70 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-base font-semibold text-[#403027] tabular-nums">
                      {formatINR(item.priceINR)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(item.id)}
                      className="text-xs text-[#755B49] hover:text-[#FF0000] transition-colors underline-offset-2 hover:underline"
                    >
                      Remove
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={!item.inStock}
                    onClick={() => handleAddSingle(item)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#403027] text-[#F8F3EC] rounded-lg hover:bg-[#5A4437] disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{item.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
