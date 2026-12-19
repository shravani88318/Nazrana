import React, { useEffect, useState } from 'react';
import {
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { formatINR } from '../lib/currency';
import { HamperProduct } from '../types/hamper';
import { SafeImage } from './SafeImage';
import { WishlistHeartButton } from './WishlistHeartButton';

export type InfoModalType =
  | 'contact'
  | 'faqs'
  | 'shipping'
  | 'returns'
  | 'privacy'
  | 'recently-viewed'
  | null;

interface InfoModalProps {
  type: InfoModalType;
  onClose: () => void;
  onGoToCorporate?: () => void;
  recentlyViewedProducts: HamperProduct[];
  wishlist: string[];
  onToggleWishlist: (productId: string) => void;
  onSelectProduct: (product: HamperProduct) => void;
  onAddToCart: (product: HamperProduct) => void;
  onClearRecentlyViewed: () => void;
}

const FAQ_ITEMS = [
  {
    q: 'Can I personalise my hamper with a custom card and photos?',
    a: 'Yes! Open Build Your Own Hamper or proceed to checkout to design a printed greeting card across 10 curated designs, 5 fonts, and an optional AI Message Assistant. You can also upload up to 8 personal photographs in Add Your Memories for Polaroid Prints, Photo Strips, Mini Prints, or a Mini Memory Album.',
  },
  {
    q: 'Do you offer luxury gift wrapping and custom wax seals?',
    a: 'During checkout, step 3 lets you choose from bespoke wrapping papers, satin or velvet ribbons, and hand-poured wax seals with custom monogram initials.',
  },
  {
    q: 'How are delivery dates and time slots handled?',
    a: 'You can pick your preferred delivery date and time slot at checkout. Complimentary scheduled courier delivery is automatically unlocked on qualifying orders.',
  },
  {
    q: 'Are taxes included in the displayed INR (₹) prices?',
    a: 'Yes, all prices across NAZRANA are shown in Indian Rupees (₹) inclusive of 5% GST, with a clear breakdown at checkout and on your order confirmation receipt.',
  },
  {
    q: 'How do corporate and bulk orders work?',
    a: 'Visit our Corporate Gifting page to browse welcome kits, client appreciation hampers, and festive gifts, or submit a Corporate Enquiry for custom ribbon branding, sleeves, and tiered bulk pricing.',
  },
  {
    q: 'How do loyalty points work?',
    a: 'Signed-in guests earn loyalty points with every order and can redeem them directly inside the checkout drawer towards future gift hampers.',
  },
  {
    q: 'Can I cancel or modify my order after placing it?',
    a: 'Orders can be cancelled from My Orders while they are still in the confirmed stage before handcrafting begins. Once personalised cards or photo keepsakes enter printing, edits are no longer possible.',
  },
];

export const InfoModal: React.FC<InfoModalProps> = ({
  type,
  onClose,
  onGoToCorporate,
  recentlyViewedProducts,
  wishlist,
  onToggleWishlist,
  onSelectProduct,
  onAddToCart,
  onClearRecentlyViewed,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);

  useEffect(() => {
    if (!type) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [type, onClose]);

  if (!type) return null;

  const titles: Record<Exclude<InfoModalType, null>, { kicker: string; title: string }> = {
    contact: { kicker: 'Concierge Support', title: 'Contact Us' },
    faqs: { kicker: 'Helpful Answers', title: 'Frequently Asked Questions' },
    shipping: { kicker: 'Delivery Details', title: 'Shipping Policy' },
    returns: { kicker: 'Customer Care', title: 'Return & Refund Policy' },
    privacy: { kicker: 'Trust & Safety', title: 'Privacy Policy' },
    'recently-viewed': { kicker: 'Your Browsing History', title: 'Recently Viewed' },
  };

  const heading = titles[type];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E1B18]/50 backdrop-blur-[1px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[85vh] bg-[#F8F3EC] border border-[#E9DCCB] rounded-2xl shadow-2xl flex flex-col overflow-hidden text-[#403027]"
      >
        {/* Header */}
        <div className="shrink-0 px-6 py-5 bg-white border-b border-[#E9DCCB] flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#755B49] font-medium mb-1">
              {heading.kicker}
            </p>
            <h2 id="info-modal-title" className="font-display text-3xl text-[#403027]">
              {heading.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-full text-[#403027] hover:bg-[#E9DCCB]/70 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain p-6 space-y-5">
          {type === 'contact' && (
            <>
              <p className="text-sm text-[#755B49] leading-relaxed">
                Have a question about an order, custom hampers, festive bulk gifting, or personalisation? Our gifting concierge is happy to help.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-white border border-[#E9DCCB] rounded-xl p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#755B49]">
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Email Concierge</span>
                  </div>
                  <p className="text-sm font-medium text-[#403027]">care@nazranagifts.in</p>
                  <p className="text-xs text-[#755B49]">Replies within 1 business day</p>
                </div>

                <div className="bg-white border border-[#E9DCCB] rounded-xl p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#755B49]">
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Phone &amp; WhatsApp</span>
                  </div>
                  <p className="text-sm font-medium text-[#403027] tabular-nums">+91 98200 45120</p>
                  <p className="text-xs text-[#755B49]">Mon–Sat, 10:00 AM – 7:00 PM IST</p>
                </div>

                <div className="bg-white border border-[#E9DCCB] rounded-xl p-4 space-y-1.5 sm:col-span-2">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#755B49]">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Gifting Studio</span>
                  </div>
                  <p className="text-sm font-medium text-[#403027]">
                    NAZRANA Curated Gifting Studio, Indiranagar, Bengaluru, Karnataka 560038
                  </p>
                  <p className="text-xs text-[#755B49]">
                    Scheduled dispatches across India with careful protective packaging.
                  </p>
                </div>
              </div>

              {onGoToCorporate && (
                <div className="bg-[#E9DCCB]/55 border border-[#D9C7B2] rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="font-display text-xl text-[#403027]">
                      Planning Corporate or Bulk Orders?
                    </p>
                    <p className="text-xs text-[#755B49] mt-0.5">
                      Explore curated welcome kits, client hampers, or request a custom quote.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onGoToCorporate();
                    }}
                    className="shrink-0 px-4 py-2.5 bg-[#403027] text-[#F8F3EC] text-xs font-medium rounded-lg hover:bg-[#5A4437] transition-colors whitespace-nowrap"
                  >
                    Corporate Gifting
                  </button>
                </div>
              )}
            </>
          )}

          {type === 'faqs' && (
            <div className="space-y-2.5">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.q}
                    className="bg-white border border-[#E9DCCB] rounded-xl overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F8F3EC]/60 transition-colors"
                    >
                      <span className="text-sm font-medium text-[#403027]">{item.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#755B49] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-xs sm:text-sm text-[#755B49] leading-relaxed border-t border-[#E9DCCB]/60 pt-3">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {type === 'shipping' && (
            <div className="space-y-4 text-sm text-[#755B49] leading-relaxed">
              <div className="bg-white border border-[#E9DCCB] rounded-xl p-5 space-y-2">
                <h3 className="font-display text-xl text-[#403027]">Processing &amp; Handcrafting</h3>
                <p className="text-xs sm:text-sm">
                  Standard curated hampers ship within 24–48 business hours. Personalised greeting cards, wax-sealed boxes, and Add Your Memories photo keepsakes require an additional 1 business day for printing and quality checks.
                </p>
              </div>
              <div className="bg-white border border-[#E9DCCB] rounded-xl p-5 space-y-2">
                <h3 className="font-display text-xl text-[#403027]">Scheduled Delivery Slots</h3>
                <p className="text-xs sm:text-sm">
                  Select your preferred delivery date and time window at checkout. Metro deliveries typically arrive within 2–4 business days; pan-India locations arrive within 4–7 business days.
                </p>
              </div>
              <div className="bg-white border border-[#E9DCCB] rounded-xl p-5 space-y-2">
                <h3 className="font-display text-xl text-[#403027]">Shipping Charges &amp; Protection</h3>
                <p className="text-xs sm:text-sm">
                  Complimentary courier delivery is automatically unlocked on qualifying orders above the free shipping threshold displayed in your bag. Every hamper is double-boxed with cushioning to protect fragile keepsakes, jars, and ribbons.
                </p>
              </div>
              <div className="bg-white border border-[#E9DCCB] rounded-xl p-5 space-y-2">
                <h3 className="font-display text-xl text-[#403027]">Live Order Tracking</h3>
                <p className="text-xs sm:text-sm">
                  Follow your gift from confirmation and handcrafting through quality check, dispatch, and final delivery anytime inside My Orders.
                </p>
              </div>
            </div>
          )}

          {type === 'returns' && (
            <div className="space-y-4 text-sm text-[#755B49] leading-relaxed">
              <div className="bg-white border border-[#E9DCCB] rounded-xl p-5 space-y-2">
                <h3 className="font-display text-xl text-[#403027]">Damaged or Incorrect Items</h3>
                <p className="text-xs sm:text-sm">
                  If a hamper arrives damaged in transit or is missing an item, contact us at{' '}
                  <span className="font-medium text-[#403027]">care@nazranagifts.in</span> within{' '}
                  <span className="font-medium text-[#403027]">48 hours of delivery</span> with clear photos of the box and item. We will arrange a complimentary replacement or full refund.
                </p>
              </div>
              <div className="bg-white border border-[#E9DCCB] rounded-xl p-5 space-y-2">
                <h3 className="font-display text-xl text-[#403027]">Ready-Made Hampers</h3>
                <p className="text-xs sm:text-sm">
                  Unopened, non-perishable standard hampers are eligible for return within 7 days of delivery in their original packaging with ribbons and seals intact.
                </p>
              </div>
              <div className="bg-white border border-[#E9DCCB] rounded-xl p-5 space-y-2">
                <h3 className="font-display text-xl text-[#403027]">
                  Personalised Gifts, Photo Keepsakes &amp; Perishables
                </h3>
                <p className="text-xs sm:text-sm">
                  Custom-printed greeting cards, monogrammed wax seals, Add Your Memories photo prints/albums, sweets, chocolates, and fresh florals are crafted exclusively for your order and cannot be returned unless damaged or incorrect upon arrival.
                </p>
              </div>
              <div className="bg-white border border-[#E9DCCB] rounded-xl p-5 space-y-2">
                <h3 className="font-display text-xl text-[#403027]">Refund Timelines</h3>
                <p className="text-xs sm:text-sm">
                  Approved refunds are initiated within 2 business days to the original payment method (UPI, card, or wallet) and typically reflect within 5–7 business days.
                </p>
              </div>
            </div>
          )}

          {type === 'privacy' && (
            <div className="space-y-4 text-sm text-[#755B49] leading-relaxed">
              <div className="bg-white border border-[#E9DCCB] rounded-xl p-5 space-y-2">
                <h3 className="font-display text-xl text-[#403027]">Information We Collect</h3>
                <p className="text-xs sm:text-sm">
                  We collect only the details needed to fulfil your gifts — your name, email, contact number, saved delivery addresses, wishlist preferences, and order history when you choose to create an account.
                </p>
              </div>
              <div className="bg-white border border-[#E9DCCB] rounded-xl p-5 space-y-2">
                <h3 className="font-display text-xl text-[#403027]">Personal Photos &amp; Greeting Messages</h3>
                <p className="text-xs sm:text-sm">
                  Photos uploaded in Add Your Memories are previewed locally in your browser and used solely to prepare your requested keepsake prints or mini albums. We never sell, publish, or share your personal photographs or gift messages with third parties.
                </p>
              </div>
              <div className="bg-white border border-[#E9DCCB] rounded-xl p-5 space-y-2">
                <h3 className="font-display text-xl text-[#403027]">Data Security &amp; Your Choices</h3>
                <p className="text-xs sm:text-sm">
                  Account data and orders are protected using authenticated access controls so only you can view your saved profile, addresses, and orders. You may update your details or request deletion anytime by emailing{' '}
                  <span className="font-medium text-[#403027]">care@nazranagifts.in</span>.
                </p>
              </div>
            </div>
          )}

          {type === 'recently-viewed' && (
            <>
              {recentlyViewedProducts.length === 0 ? (
                <div className="bg-white border border-[#E9DCCB] rounded-xl p-10 text-center space-y-2">
                  <Clock className="w-8 h-8 text-[#B5A394] mx-auto" aria-hidden="true" />
                  <h3 className="font-display text-2xl text-[#403027]">
                    No recently viewed gifts yet
                  </h3>
                  <p className="text-xs text-[#755B49] max-w-sm mx-auto">
                    Explore our curated hampers and click any gift to inspect its contents — it will appear right here for easy access.
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-[#755B49]">
                      Showing your last {recentlyViewedProducts.length} viewed{' '}
                      {recentlyViewedProducts.length === 1 ? 'gift' : 'gifts'}
                    </p>
                    <button
                      type="button"
                      onClick={onClearRecentlyViewed}
                      className="inline-flex items-center gap-1.5 text-xs text-[#755B49] hover:text-[#403027] transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Clear History</span>
                    </button>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {recentlyViewedProducts.map((product) => (
                      <article
                        key={product.id}
                        className="bg-white border border-[#E9DCCB] rounded-xl overflow-hidden flex flex-col"
                      >
                        <div className="relative aspect-[4/3] bg-[#F2EDE6]">
                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onSelectProduct(product);
                            }}
                            className="w-full h-full block text-left"
                          >
                            <SafeImage
                              src={product.image}
                              alt={product.name}
                              fallbackTitle={product.name}
                              className="w-full h-full object-cover"
                            />
                          </button>
                          <div className="absolute top-2.5 right-2.5">
                            <WishlistHeartButton
                              active={wishlist.includes(product.id)}
                              onToggle={() => onToggleWishlist(product.id)}
                              productName={product.name}
                              size="sm"
                            />
                          </div>
                        </div>
                        <div className="p-3.5 flex-1 flex flex-col justify-between gap-2.5">
                          <div>
                            <p className="text-[11px] text-[#755B49] truncate">
                              {product.category}
                            </p>
                            <button
                              type="button"
                              onClick={() => {
                                onClose();
                                onSelectProduct(product);
                              }}
                              className="font-display text-lg text-[#403027] leading-snug text-left hover:underline"
                            >
                              {product.name}
                            </button>
                          </div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-[#403027] tabular-nums">
                              {formatINR(product.priceINR ?? product.price)}
                            </span>
                            <button
                              type="button"
                              onClick={() => onAddToCart(product)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#403027] text-[#F8F3EC] text-xs font-medium rounded-lg hover:bg-[#5A4437] transition-colors"
                            >
                              <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Add</span>
                            </button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
