import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import {
  RECIPIENT_OPTIONS,
  STYLE_COLLECTIONS,
  TRADITIONAL_SUBCOLLECTIONS,
} from '../data/catalog';
import {
  GiftRecipient,
  HamperProduct,
  StyleCollectionId,
  TraditionalSubcollection,
} from '../types/hamper';
import {
  BudgetFilter,
  formatINR,
  INR_BUDGET_OPTIONS,
  matchesBudgetFilter,
} from '../lib/currency';
import { SafeImage } from './SafeImage';
import { WishlistHeartButton } from './WishlistHeartButton';

interface StyleCollectionPageProps {
  collectionId: StyleCollectionId;
  products: HamperProduct[];
  wishlist: string[];
  onBack: () => void;
  onSelectCollection: (id: StyleCollectionId) => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: HamperProduct) => void;
  onSelectProduct: (product: HamperProduct) => void;
  onGoToBuilder: (presetStyle?: 'All' | 'Modern' | 'Traditional') => void;
  initialSubcollection?: TraditionalSubcollection | 'All';
  subcollectionToken?: number;
  scrollToAccessories?: boolean;
}

type SortOption = 'popular' | 'price-asc' | 'price-desc' | 'newest';

const HERITAGE_CRAFT_HIGHLIGHTS = [
  'Kundan & Oxidised Jewellery',
  'Jhumkas & Pearl Chandbalis',
  'Artisan Bangles & Bindi Sets',
  'Silk Potli Bags & Embroidered Pouches',
  'Organic Mehendi Cones',
  'Mini Crystal Attar Bottles',
  'Brass Decorative Diyas & Thalis',
  'Handcrafted Beaded Torans',
  'Indian Sweets & Dry Fruit Boxes',
  'Saffron & Sandalwood Festive Candles',
  'Traditional Gift Boxes & Ethnic Decor',
  'Personalised Shagun Keepsakes',
];

const RECIPIENT_LABEL_MAP: Record<GiftRecipient, string> = {
  her: 'For Her',
  him: 'For Him',
  anyone: 'For Anyone',
};

export const StyleCollectionPage: React.FC<StyleCollectionPageProps> = ({
  collectionId,
  products,
  wishlist,
  onBack,
  onSelectCollection,
  onToggleWishlist,
  onAddToCart,
  onSelectProduct,
  onGoToBuilder,
  initialSubcollection = 'All',
  subcollectionToken = 0,
  scrollToAccessories = false,
}) => {
  const meta =
    STYLE_COLLECTIONS.find((c) => c.id === collectionId) || STYLE_COLLECTIONS[0];
  const isTraditional = collectionId === 'traditional-indian';

  const [selectedSubcollection, setSelectedSubcollection] = useState<
    TraditionalSubcollection | 'All'
  >(initialSubcollection);
  const [selectedRecipient, setSelectedRecipient] = useState<GiftRecipient | 'all'>('all');
  const [budgetFilter, setBudgetFilter] = useState<BudgetFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('popular');

  // Reset local filters cleanly when switching between collections or deep-linking
  React.useEffect(() => {
    setSelectedSubcollection(initialSubcollection);
    setSelectedRecipient('all');
    setBudgetFilter('all');
    setSortBy('popular');
    if (scrollToAccessories && isTraditional) {
      setTimeout(() => {
        document
          .getElementById('heritage-accessories-section')
          ?.scrollIntoView({ behavior: 'smooth' });
      }, 140);
    }
  }, [collectionId, initialSubcollection, subcollectionToken, scrollToAccessories, isTraditional]);

  const filteredProducts = useMemo(() => {
    const base = products.filter((p) => {
      if (isTraditional) {
        if (!p.isTraditional) return false;
        if (
          selectedSubcollection !== 'All' &&
          p.traditionalSubcollection !== selectedSubcollection
        ) {
          return false;
        }
      } else {
        // Strictly keep modern collections free of traditional Indian hampers
        if (p.isTraditional) return false;
        const matchesStyle =
          p.styleCollection === collectionId || p.styleTags.includes(meta.styleTag);
        if (!matchesStyle) return false;
      }

      if (selectedRecipient !== 'all' && !p.recipient.includes(selectedRecipient)) {
        return false;
      }
      if (!matchesBudgetFilter(p.priceINR ?? p.price, budgetFilter)) return false;

      return true;
    });

    return [...base].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'newest') {
        return (a.tag === 'New Arrival' ? -1 : 1) - (b.tag === 'New Arrival' ? -1 : 1);
      }
      return b.popularity - a.popularity;
    });
  }, [
    products,
    isTraditional,
    collectionId,
    meta.styleTag,
    selectedSubcollection,
    selectedRecipient,
    budgetFilter,
    sortBy,
  ]);

  const otherCollections = useMemo(
    () => STYLE_COLLECTIONS.filter((c) => c.id !== collectionId),
    [collectionId]
  );

  const clearFilters = () => {
    setSelectedSubcollection('All');
    setSelectedRecipient('all');
    setBudgetFilter('all');
    setSortBy('popular');
  };

  return (
    <div
      className={
        isTraditional
          ? 'bg-[#FBF7F0] text-[#2A1D1B] min-h-screen'
          : 'bg-[#FAF8F5] text-[#1E1B18] min-h-screen'
      }
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 pb-16">
        {/* Breadcrumb Back Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <button
            type="button"
            onClick={onBack}
            className={`inline-flex items-center gap-2 text-xs font-medium transition-colors ${
              isTraditional
                ? 'text-[#6A4A3A] hover:text-[#4A1D24]'
                : 'text-[#6B625B] hover:text-[#1E1B18]'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Collections</span>
          </button>

          <button
            type="button"
            onClick={() => onGoToBuilder(isTraditional ? 'Traditional' : 'Modern')}
            className={`inline-flex items-center gap-1.5 text-xs font-medium transition-colors ${
              isTraditional
                ? 'text-[#7A541C] hover:text-[#4A1D24]'
                : 'text-[#9C7A47] hover:text-[#1E1B18]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {isTraditional
                ? 'Mix Traditional & Modern in Builder'
                : 'Customise in Hamper Builder'}
            </span>
          </button>
        </div>

        {/* Dedicated Collection Hero */}
        {isTraditional ? (
          <section className="relative overflow-hidden rounded-2xl bg-[#4A1D24] border border-[#B38A47]/60 mb-10">
            {/* Subtle hairline heritage corner motifs */}
            <svg
              aria-hidden="true"
              viewBox="0 0 120 120"
              className="hidden sm:block absolute top-0 left-0 w-24 h-24 text-[#C9A45C]/30 pointer-events-none"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            >
              <path d="M12 12 L108 12 M12 12 L12 108" />
              <path d="M22 22 L72 22 C44 28 28 44 22 72 Z" />
              <circle cx="32" cy="32" r="4" />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 120 120"
              className="hidden sm:block absolute bottom-0 left-0 w-20 h-20 text-[#C9A45C]/25 pointer-events-none -scale-y-100"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            >
              <path d="M12 12 L96 12 M12 12 L12 96" />
              <path d="M22 22 L64 22 C40 28 28 40 22 64 Z" />
            </svg>

            <div className="grid lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center relative z-10">
                <p className="text-[11px] uppercase tracking-[0.26em] text-[#DEC182] font-medium mb-3">
                  Heritage Indian Collection
                </p>
                <h1 className="font-display text-4xl sm:text-5xl text-[#FBF7F0] leading-[1.08] mb-4 [text-wrap:balance]">
                  Traditional Indian Hampers
                </h1>
                <p className="text-sm sm:text-[15px] text-[#EDE3D4]/90 leading-relaxed mb-7 max-w-lg">
                  {meta.description}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onGoToBuilder('All')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C9A45C] text-[#2A1417] text-xs sm:text-sm font-semibold rounded-lg hover:bg-[#DEC182] transition-colors whitespace-nowrap"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Mix Traditional &amp; Modern in Builder</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      document
                        .getElementById('collection-products')
                        ?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 border border-[#C9A45C]/60 text-[#FBF7F0] text-xs sm:text-sm font-medium rounded-lg hover:bg-[#FBF7F0]/10 transition-colors whitespace-nowrap"
                  >
                    <span>Explore {filteredProducts.length} Editions</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-[380px] bg-[#361419]">
                <SafeImage
                  src={meta.heroImage}
                  alt="Traditional Indian heritage brocade gift hamper with brass diya, embroidered potli, crystal attar, and saffron mithai"
                  fallbackTitle="Traditional Indian Hampers"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </section>
        ) : (
          <section className="grid lg:grid-cols-12 gap-0 overflow-hidden rounded-2xl bg-white border border-[#E6DFD5] mb-10">
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
              <p className="text-xs uppercase tracking-[0.22em] text-[#9C7A47] font-medium mb-3">
                {meta.accentLabel}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl text-[#1E1B18] leading-[1.08] mb-4 [text-wrap:balance]">
                {meta.title}
              </h1>
              <p className="text-sm sm:text-[15px] text-[#6B625B] leading-relaxed mb-7 max-w-lg">
                {meta.description}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onGoToBuilder('Modern')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1E1B18] text-[#FAF8F5] text-xs sm:text-sm font-medium rounded-lg hover:bg-[#35302B] transition-colors whitespace-nowrap"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Build a {meta.shortTitle} Hamper</span>
                </button>
                <button
                  type="button"
                  onClick={onBack}
                  className="px-4 py-2.5 text-xs sm:text-sm font-medium text-[#6B625B] hover:text-[#1E1B18] transition-colors"
                >
                  View All Styles
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 min-h-[250px] lg:min-h-[340px] bg-[#F2EDE6]">
              <SafeImage
                src={meta.heroImage}
                alt={meta.title}
                fallbackTitle={meta.title}
                className={`w-full h-full object-cover ${meta.imagePosition || 'object-center'}`}
              />
            </div>
          </section>
        )}

        {/* Heritage Indian Subcollections Navigation */}
        {isTraditional && (
          <section className="mb-7">
            <p className="text-xs uppercase tracking-[0.2em] text-[#7A541C] font-medium mb-3">
              Browse by Traditional Occasion
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedSubcollection('All')}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                  selectedSubcollection === 'All'
                    ? 'bg-[#4A1D24] text-[#FBF7F0] border-[#4A1D24]'
                    : 'bg-white text-[#4A2E2A] border-[#D8C39E] hover:border-[#B38A47] hover:text-[#4A1D24]'
                }`}
              >
                All Traditional ({products.filter((p) => p.isTraditional).length})
              </button>
              {TRADITIONAL_SUBCOLLECTIONS.map((sub) => {
                const active = selectedSubcollection === sub;
                return (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setSelectedSubcollection(sub)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#4A1D24] text-[#FBF7F0] border-[#4A1D24]'
                        : 'bg-white text-[#4A2E2A] border-[#D8C39E] hover:border-[#B38A47] hover:text-[#4A1D24]'
                    }`}
                  >
                    {sub}
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Filter Bar: Recipient, Budget, Sort */}
        <section
          id="collection-products"
          className={`rounded-xl p-4 mb-8 border ${
            isTraditional
              ? 'bg-white border-[#D8C39E]'
              : 'bg-white border-[#E6DFD5]'
          }`}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-medium mr-1 ${
                  isTraditional ? 'text-[#7A541C]' : 'text-[#6B625B]'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Recipient:
              </span>
              {RECIPIENT_OPTIONS.map((opt) => {
                const active = selectedRecipient === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedRecipient(opt.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap ${
                      active
                        ? isTraditional
                          ? 'bg-[#1E3A30] text-[#FBF7F0] border-[#1E3A30]'
                          : 'bg-[#1E1B18] text-[#FAF8F5] border-[#1E1B18]'
                        : isTraditional
                        ? 'bg-[#FBF7F0] text-[#4A2E2A] border-[#E3D3B8] hover:border-[#B38A47]'
                        : 'bg-[#FAF8F5] text-[#6B625B] border-[#E6DFD5] hover:bg-[#F2EDE6] hover:text-[#1E1B18]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <select
                value={budgetFilter}
                onChange={(e) => setBudgetFilter(e.target.value as BudgetFilter)}
                aria-label="Filter collection by budget"
                className={`px-3 py-1.5 text-xs rounded-lg border focus:outline-none ${
                  isTraditional
                    ? 'bg-[#FBF7F0] border-[#D8C39E] text-[#2A1D1B] focus:border-[#4A1D24]'
                    : 'bg-[#FAF8F5] border-[#E6DFD5] text-[#1E1B18] focus:border-[#9C7A47]'
                }`}
              >
                {INR_BUDGET_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort collection products"
                className={`px-3 py-1.5 text-xs rounded-lg border focus:outline-none ${
                  isTraditional
                    ? 'bg-[#FBF7F0] border-[#D8C39E] text-[#2A1D1B] focus:border-[#4A1D24]'
                    : 'bg-[#FAF8F5] border-[#E6DFD5] text-[#1E1B18] focus:border-[#9C7A47]'
                }`}
              >
                <option value="popular">Sort: Popularity</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="newest">Newest Arrivals</option>
              </select>
            </div>
          </div>
        </section>

        {/* Collection Product Grid */}
        {filteredProducts.length === 0 ? (
          <div
            className={`rounded-xl p-12 text-center border mb-14 ${
              isTraditional
                ? 'bg-white border-[#D8C39E]'
                : 'bg-white border-[#E6DFD5]'
            }`}
          >
            <p className="font-display text-2xl mb-2">
              No hampers match those filters
            </p>
            <p
              className={`text-sm mb-5 ${
                isTraditional ? 'text-[#6A4A3A]' : 'text-[#6B625B]'
              }`}
            >
              Adjust your recipient or budget filter, or compose a bespoke hamper in the builder.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={clearFilters}
                className={`px-4 py-2 text-xs font-medium rounded-lg border ${
                  isTraditional
                    ? 'border-[#D8C39E] text-[#4A1D24] hover:bg-[#FBF7F0]'
                    : 'border-[#E6DFD5] hover:bg-[#F2EDE6]'
                }`}
              >
                Reset Filters
              </button>
              <button
                type="button"
                onClick={() => onGoToBuilder(isTraditional ? 'All' : 'Modern')}
                className={`px-4 py-2 text-xs font-medium rounded-lg ${
                  isTraditional
                    ? 'bg-[#4A1D24] text-[#FBF7F0]'
                    : 'bg-[#1E1B18] text-[#FAF8F5]'
                }`}
              >
                Open Hamper Builder
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 mb-14">
            {filteredProducts.map((product) => {
              const wished = wishlist.includes(product.id);
              const recipientSummary = product.recipient
                .map((r) => RECIPIENT_LABEL_MAP[r])
                .join(' / ');
              return (
                <article
                  key={product.id}
                  className={`group rounded-xl overflow-hidden flex flex-col border transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                    isTraditional
                      ? 'bg-white border-[#D8C39E]'
                      : 'bg-white border-[#E6DFD5]'
                  }`}
                >
                  <div
                    className={`relative aspect-[4/3] overflow-hidden ${
                      isTraditional ? 'bg-[#EFE5D4]' : 'bg-[#F2EDE6]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="w-full h-full block text-left"
                      aria-label={`View details for ${product.name}`}
                    >
                      <SafeImage
                        src={product.image}
                        alt={product.name}
                        fallbackTitle={product.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </button>

                    <div className="absolute top-3 right-3 z-10">
                      <WishlistHeartButton
                        active={wished}
                        onToggle={() => onToggleWishlist(product.id)}
                        productName={product.name}
                        size="md"
                      />
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p
                        className={`text-xs mb-1.5 ${
                          isTraditional ? 'text-[#7A541C]' : 'text-[#6B625B]'
                        }`}
                      >
                        {isTraditional && product.traditionalSubcollection
                          ? product.traditionalSubcollection
                          : product.category}
                        <span aria-hidden="true"> · </span>
                        <span
                          className={
                            isTraditional
                              ? 'text-[#1E3A30] font-medium'
                              : 'text-[#9C7A47] font-medium'
                          }
                        >
                          {recipientSummary}
                        </span>
                      </p>
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="text-left block w-full"
                      >
                        <h2
                          className={`font-display text-2xl leading-snug mb-1 transition-colors ${
                            isTraditional
                              ? 'text-[#2A1D1B] group-hover:text-[#4A1D24]'
                              : 'text-[#1E1B18] group-hover:text-[#9C7A47]'
                          }`}
                        >
                          {product.name}
                        </h2>
                      </button>
                      <p
                        className={`text-xs mb-4 line-clamp-2 ${
                          isTraditional ? 'text-[#6A4A3A]' : 'text-[#6B625B]'
                        }`}
                      >
                        {product.subtitle}
                      </p>
                    </div>

                    <div
                      className={`flex items-center justify-between pt-3 border-t ${
                        isTraditional ? 'border-[#EFE4D0]' : 'border-[#F2EDE6]'
                      }`}
                    >
                      <span
                        className={`text-base font-semibold tabular-nums ${
                          isTraditional ? 'text-[#2A1D1B]' : 'text-[#1E1B18]'
                        }`}
                      >
                        {formatINR(product.priceINR ?? product.price)}
                      </span>
                      <button
                        type="button"
                        disabled={!product.inStock}
                        onClick={() => onAddToCart(product)}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 ${
                          isTraditional
                            ? 'bg-[#4A1D24] text-[#FBF7F0] hover:bg-[#612730]'
                            : 'bg-[#1E1B18] text-[#FAF8F5] hover:bg-[#35302B]'
                        }`}
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>{product.inStock ? 'Add to Bag' : 'Sold Out'}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Included Across Our Heritage Edit (Traditional page only) */}
        {isTraditional && (
          <section
            id="heritage-accessories-section"
            className="rounded-2xl bg-[#1E3A30] text-[#FBF7F0] p-7 sm:p-10 mb-14 border border-[#B38A47]/40"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#DEC182] font-medium mb-2">
                  Curated Craft &amp; Artisanal Components
                </p>
                <h2 className="font-display text-3xl text-[#FBF7F0]">
                  Included Across Our Heritage Edit
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onGoToBuilder('All')}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#C9A45C] text-[#1E2B25] text-xs font-semibold rounded-lg hover:bg-[#DEC182] transition-colors whitespace-nowrap self-start md:self-auto"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Combine Items Across Styles</span>
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3 text-sm text-[#EDE3D4]">
              {HERITAGE_CRAFT_HIGHLIGHTS.map((item) => (
                <div
                  key={item}
                  className="py-2 border-b border-[#C9A45C]/25 flex items-center justify-between"
                >
                  <span>{item}</span>
                  <span className="text-[#DEC182] text-xs" aria-hidden="true">
                    ✦
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Explore Other Style Collections */}
        <section
          className={`pt-10 border-t ${
            isTraditional ? 'border-[#D8C39E]' : 'border-[#E6DFD5]'
          }`}
        >
          <p
            className={`text-xs uppercase tracking-[0.2em] font-medium mb-2 ${
              isTraditional ? 'text-[#7A541C]' : 'text-[#9C7A47]'
            }`}
          >
            Continue Browsing
          </p>
          <h2 className="font-display text-3xl mb-6">Explore Other Styles</h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
            {otherCollections.map((col) => (
              <button
                key={col.id}
                type="button"
                onClick={() => onSelectCollection(col.id)}
                className={`group text-left rounded-xl overflow-hidden border transition-colors ${
                  col.isTraditional
                    ? 'bg-[#4A1D24] border-[#B38A47]/60 text-[#FBF7F0]'
                    : 'bg-white border-[#E6DFD5] text-[#1E1B18] hover:border-[#9C7A47]'
                }`}
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F2EDE6]">
                  <SafeImage
                    src={col.cardImage}
                    alt={col.title}
                    fallbackTitle={col.shortTitle}
                    className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                      col.imagePosition || 'object-center'
                    }`}
                  />
                </div>
                <div className="p-2.5">
                  <p className="text-xs font-semibold leading-tight line-clamp-2">
                    {col.shortTitle}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
