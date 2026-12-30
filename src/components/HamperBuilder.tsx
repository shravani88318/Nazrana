import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  GripVertical,
  Minus,
  Package,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  BUILDER_BOX_SIZES,
  BUILDER_BOX_STYLES,
  BUILDER_ITEM_CATEGORIES,
  BUILDER_LININGS,
  BUILDER_RIBBONS,
  HERO_IMAGE,
  IMG_TRAD_HERO,
  STYLE_FILTER_OPTIONS,
} from '../data/catalog';
import {
  BUILDER_DECORATIONS,
  BUILDER_OCCASIONS,
  IMG_BOYS_HERO,
  IMG_BOYS_TRADITIONAL,
  IMG_GIRLS_HERO,
  UNIFIED_BUILDER_ITEMS,
} from '../data/boysGirlsCatalog';
import {
  APPROVED_SKINCARE_BRANDS,
  ApprovedSkincareBrand,
  INDIAN_SKINCARE_ITEMS,
  skincareItemToBuilderItem,
} from '../data/indianSkincareCatalog';
import { formatINR, MONOGRAM_FEE_INR } from '../lib/currency';
import {
  buildPersonalizationNoteSummary,
  computeMemoriesFeeINR,
  DEFAULT_PERSONALIZATION,
} from '../data/personalization';
import {
  BuilderItem,
  BuilderItemCategory,
  CartItem,
  CustomHamperSlotItem,
  GiftStyleTag,
  PersonalizationConfig,
} from '../types/hamper';
import { MakeItPersonalStudio } from './MakeItPersonalStudio';
import { WishlistHeartButton } from './WishlistHeartButton';

export type BuilderStyleFilter = 'All' | 'Modern' | 'Traditional';
export type BuilderRecipient = 'girl' | 'boy' | 'anyone';
export type BuilderSourceFilter = 'All' | 'Boys' | 'Girls' | 'Modern' | 'Traditional' | 'Skincare';

interface HamperBuilderProps {
  onAddCustomHamperToCart: (item: CartItem) => void;
  wishlist?: string[];
  onToggleWishlist?: (productId: string) => void;
  initialStyleFilter?: BuilderStyleFilter;
  initialRecipient?: BuilderRecipient;
  initialStep?: 1 | 2 | 3;
  initialPersonalTab?: 'card' | 'memories';
  initialSourceFilter?: BuilderSourceFilter;
  initialSkincareBrand?: ApprovedSkincareBrand;
  navToken?: number;
  preloadedItems?: BuilderItem[];
  onPreloadConsumed?: () => void;
}

export const HamperBuilder: React.FC<HamperBuilderProps> = ({
  onAddCustomHamperToCart,
  wishlist = [],
  onToggleWishlist,
  initialStyleFilter = 'All',
  initialRecipient = 'anyone',
  initialStep = 1,
  initialPersonalTab = 'card',
  initialSourceFilter,
  initialSkincareBrand,
  navToken = 0,
  preloadedItems,
  onPreloadConsumed,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(initialStep);
  const [builderRecipient, setBuilderRecipient] = useState<BuilderRecipient>(initialRecipient);
  const [selectedOccasion, setSelectedOccasion] = useState<string>('Birthday');
  const [selectedGiftingStyle, setSelectedGiftingStyle] = useState<GiftStyleTag>('Modern');

  const [selectedBox, setSelectedBox] = useState(BUILDER_BOX_STYLES[0]);
  const [selectedSize, setSelectedSize] = useState(BUILDER_BOX_SIZES[1]);
  const [selectedLining, setSelectedLining] = useState(BUILDER_LININGS[0]);
  const [selectedRibbon, setSelectedRibbon] = useState(BUILDER_RIBBONS[0]);
  const [selectedDecorationIds, setSelectedDecorationIds] = useState<string[]>([]);

  const [sourceFilter, setSourceFilter] = useState<BuilderSourceFilter>(
    initialSourceFilter
      ? initialSourceFilter
      : initialStyleFilter === 'Traditional'
      ? 'Traditional'
      : initialStyleFilter === 'Modern'
      ? 'Modern'
      : 'All'
  );
  const [selectedSkincareBrands, setSelectedSkincareBrands] = useState<ApprovedSkincareBrand[]>(
    initialSkincareBrand ? [initialSkincareBrand] : []
  );
  const [skincareVariantMap, setSkincareVariantMap] = useState<Record<string, string>>({});
  const [itemCategoryFilter, setItemCategoryFilter] = useState<BuilderItemCategory | 'All'>('All');
  const [itemSearch, setItemSearch] = useState('');
  const [trayItems, setTrayItems] = useState<CustomHamperSlotItem[]>([
    { item: UNIFIED_BUILDER_ITEMS.find((i) => i.id === 'by-b-01') || UNIFIED_BUILDER_ITEMS[0], quantity: 1 },
    { item: UNIFIED_BUILDER_ITEMS.find((i) => i.id === 'gl-e-05') || UNIFIED_BUILDER_ITEMS[1], quantity: 1 },
  ]);

  const [personalization, setPersonalization] = useState<PersonalizationConfig>(
    DEFAULT_PERSONALIZATION
  );
  const [includeMonogram, setIncludeMonogram] = useState(false);
  const [monogramText, setMonogramText] = useState('');

  const [draggingItemId, setDraggingItemId] = useState<string | null>(null);
  const [isTrayDragOver, setIsTrayDragOver] = useState(false);
  const [statusNotice, setStatusNotice] = useState('');

  useEffect(() => {
    setBuilderRecipient(initialRecipient);
  }, [initialRecipient]);

  useEffect(() => {
    setStep(initialStep);
  }, [initialStep, navToken]);

  useEffect(() => {
    if (initialSourceFilter) {
      setSourceFilter(initialSourceFilter);
    } else if (initialStyleFilter === 'Traditional') {
      setSourceFilter('Traditional');
      setSelectedGiftingStyle('Traditional');
    } else if (initialStyleFilter === 'Modern') {
      setSourceFilter('Modern');
      setSelectedGiftingStyle('Modern');
    } else {
      setSourceFilter('All');
    }
  }, [initialStyleFilter, initialSourceFilter, navToken]);

  useEffect(() => {
    if (initialSkincareBrand) {
      setSelectedSkincareBrands([initialSkincareBrand]);
    }
  }, [initialSkincareBrand, navToken]);

  useEffect(() => {
    if (preloadedItems && preloadedItems.length > 0) {
      const next: CustomHamperSlotItem[] = preloadedItems.slice(0, 9).map((it) => ({
        item: it,
        quantity: 1,
      }));
      setTrayItems(next);
      if (next.length > 6) {
        setSelectedSize(BUILDER_BOX_SIZES[2]);
      }
      setStep(2);
      setStatusNotice(`Loaded ${next.length} items into your custom hamper tray — mix freely!`);
      onPreloadConsumed?.();
    }
  }, [preloadedItems, onPreloadConsumed]);

  const skincareBuilderItems = useMemo(() => {
    return INDIAN_SKINCARE_ITEMS.map((sk) => {
      const chosenId = skincareVariantMap[sk.id];
      const variant = sk.variants.find((v) => v.id === chosenId) ?? sk.variants[0];
      return {
        sk,
        variant,
        builderItem: skincareItemToBuilderItem(sk, variant),
      };
    });
  }, [skincareVariantMap]);

  const allBuilderItems = useMemo<BuilderItem[]>(
    () => [
      ...skincareBuilderItems.map((entry) => entry.builderItem),
      ...UNIFIED_BUILDER_ITEMS,
    ],
    [skincareBuilderItems]
  );

  const skincareLookupByBuilderId = useMemo(() => {
    const map = new Map<string, (typeof skincareBuilderItems)[number]>();
    skincareBuilderItems.forEach((entry) => map.set(entry.builderItem.id, entry));
    return map;
  }, [skincareBuilderItems]);

  const toggleBuilderBrand = (brand: ApprovedSkincareBrand) => {
    setSelectedSkincareBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const filteredCatalogItems = useMemo(() => {
    const q = itemSearch.trim().toLowerCase();
    return allBuilderItems.filter((item) => {
      if (itemCategoryFilter !== 'All' && item.category !== itemCategoryFilter) return false;
      const isSkincareBrandItem = Boolean(skincareLookupByBuilderId.get(item.id));
      if (sourceFilter === 'Skincare') {
        if (!isSkincareBrandItem) return false;
      } else if (sourceFilter === 'Boys' && item.audience !== 'boys') {
        return false;
      } else if (sourceFilter === 'Girls' && item.audience !== 'girls') {
        return false;
      } else if (sourceFilter === 'Modern' && item.styleOrigin === 'Traditional') {
        return false;
      } else if (sourceFilter === 'Traditional' && item.styleOrigin !== 'Traditional') {
        return false;
      }

      if (selectedSkincareBrands.length > 0) {
        const skEntry = skincareLookupByBuilderId.get(item.id);
        if (!skEntry || !selectedSkincareBrands.includes(skEntry.sk.brand)) {
          return false;
        }
      }

      if (
        q &&
        !item.name.toLowerCase().includes(q) &&
        !item.category.toLowerCase().includes(q) &&
        !item.description.toLowerCase().includes(q) &&
        !(item.sectionGroup || '').toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [
    allBuilderItems,
    itemCategoryFilter,
    sourceFilter,
    itemSearch,
    selectedSkincareBrands,
    skincareLookupByBuilderId,
  ]);

  const totalItemCount = useMemo(
    () => trayItems.reduce((sum, entry) => sum + entry.quantity, 0),
    [trayItems]
  );

  const capacityRemaining = selectedSize.capacity - totalItemCount;

  const selectedDecorations = useMemo(
    () => BUILDER_DECORATIONS.filter((d) => selectedDecorationIds.includes(d.id)),
    [selectedDecorationIds]
  );

  const memoriesFeeINR = useMemo(
    () => computeMemoriesFeeINR(personalization.memories),
    [personalization.memories]
  );

  const totalPrice = useMemo(() => {
    const vesselTotal = selectedBox.basePrice + selectedSize.surcharge;
    const giftsTotal = trayItems.reduce(
      (sum, entry) => sum + (entry.item.priceINR ?? entry.item.price) * entry.quantity,
      0
    );
    const decorFee = selectedDecorations.reduce((sum, d) => sum + d.feeINR, 0);
    const monogramFee = includeMonogram ? MONOGRAM_FEE_INR : 0;
    return vesselTotal + giftsTotal + decorFee + monogramFee + memoriesFeeINR;
  }, [selectedBox, selectedSize, trayItems, selectedDecorations, includeMonogram, memoriesFeeINR]);

  const totalPriceINR = totalPrice;

  const showNotice = (msg: string) => {
    setStatusNotice(msg);
    setTimeout(() => setStatusNotice(''), 2600);
  };

  const toggleDecoration = (id: string) => {
    setSelectedDecorationIds((prev) =>
      prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]
    );
  };

  const addItemToTray = (item: BuilderItem) => {
    if (totalItemCount >= selectedSize.capacity) {
      showNotice(
        `Your ${selectedSize.name} fits up to ${selectedSize.capacity} items. Upgrade to Grand Keepsake or remove an item.`
      );
      return;
    }
    setTrayItems((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
    showNotice(`Added ${item.name} to your hamper`);
  };

  const updateItemQty = (itemId: string, delta: number) => {
    if (delta > 0 && totalItemCount >= selectedSize.capacity) {
      showNotice(`Capacity reached (${selectedSize.capacity} items).`);
      return;
    }
    setTrayItems((prev) =>
      prev
        .map((entry) =>
          entry.item.id === itemId ? { ...entry, quantity: entry.quantity + delta } : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const removeItemFromTray = (itemId: string) => {
    setTrayItems((prev) => prev.filter((entry) => entry.item.id !== itemId));
  };

  const handleDragStartCatalog = (e: React.DragEvent, itemId: string) => {
    setDraggingItemId(itemId);
    e.dataTransfer.setData('text/plain', `catalog:${itemId}`);
    e.dataTransfer.effectAllowed = 'copy';
  };

  const handleDragStartTray = (e: React.DragEvent, itemId: string) => {
    setDraggingItemId(itemId);
    e.dataTransfer.setData('text/plain', `tray:${itemId}`);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleTrayDrop = (e: React.DragEvent, targetIndex?: number) => {
    e.preventDefault();
    setIsTrayDragOver(false);
    setDraggingItemId(null);

    const payload = e.dataTransfer.getData('text/plain');
    if (!payload) return;

    if (payload.startsWith('catalog:')) {
      const id = payload.replace('catalog:', '');
      const found = allBuilderItems.find((i) => i.id === id);
      if (found) addItemToTray(found);
    } else if (payload.startsWith('tray:') && typeof targetIndex === 'number') {
      const id = payload.replace('tray:', '');
      setTrayItems((prev) => {
        const fromIdx = prev.findIndex((entry) => entry.item.id === id);
        if (fromIdx === -1 || fromIdx === targetIndex) return prev;
        const copy = [...prev];
        const [moved] = copy.splice(fromIdx, 1);
        copy.splice(targetIndex, 0, moved);
        return copy;
      });
    }
  };

  const handleSizeChange = (newSize: typeof selectedSize) => {
    setSelectedSize(newSize);
    if (totalItemCount > newSize.capacity) {
      showNotice(
        `Note: Current items (${totalItemCount}) exceed ${newSize.name} capacity (${newSize.capacity}).`
      );
    }
  };

  const handleFinishAndAddToBag = () => {
    if (trayItems.length === 0) {
      showNotice('Please add at least 1 gift item to your hamper box.');
      setStep(2);
      return;
    }

    const traditionalCount = trayItems.reduce(
      (sum, entry) => sum + (entry.item.styleOrigin === 'Traditional' ? entry.quantity : 0),
      0
    );
    const usesTraditionalBox =
      selectedBox.id === 'brocade-box' || selectedBox.id === 'brass-trunk';
    const isMostlyTraditional = usesTraditionalBox || traditionalCount > totalItemCount / 2;

    const previewImage = isMostlyTraditional
      ? builderRecipient === 'boy'
        ? IMG_BOYS_TRADITIONAL
        : IMG_TRAD_HERO
      : builderRecipient === 'boy'
      ? IMG_BOYS_HERO
      : builderRecipient === 'girl'
      ? IMG_GIRLS_HERO
      : HERO_IMAGE;

    const recipientLabel =
      builderRecipient === 'boy' ? 'For Boy' : builderRecipient === 'girl' ? 'For Girl' : 'For Anyone';

    const customId = `custom-${Date.now()}`;
    const cardSummaryNote = buildPersonalizationNoteSummary(personalization, 480);
    const cartItem: CartItem = {
      id: customId,
      type: 'custom',
      name: `Custom ${selectedBox.name} (${recipientLabel})`,
      subtitle: `${selectedOccasion} · ${selectedGiftingStyle} · ${totalItemCount} items · ${selectedRibbon.name}`,
      image: previewImage,
      unitPrice: Number(totalPrice.toFixed(2)),
      priceINR: totalPriceINR,
      quantity: 1,
      giftNote: cardSummaryNote,
      customConfig: {
        boxName: selectedBox.name,
        sizeName: selectedSize.name,
        liningName: selectedLining.name,
        ribbonName: selectedRibbon.name,
        recipientName: personalization.card.recipientName.trim() || recipientLabel,
        occasion: selectedOccasion,
        giftingStyle: selectedGiftingStyle,
        decorations: selectedDecorations.map((d) => d.name),
        monogramText: includeMonogram ? monogramText.trim().slice(0, 16) : undefined,
        includedItems: trayItems.map((entry) => ({
          id: entry.item.id,
          name: entry.item.name,
          category: entry.item.category,
          quantity: entry.quantity,
          price: entry.item.price,
        })),
      },
      personalization,
    };
    onAddCustomHamperToCart(cartItem);
  };

  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 pb-6 border-b border-[#E6DFD5]">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#9C7A47] font-medium mb-1.5">
            Interactive Bespoke Studio
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-[#1E1B18]">
            Build Your Own Gift Hamper
          </h1>
          <p className="text-sm text-[#6B625B] mt-2 max-w-xl">
            Pick Girl, Boy, or Anyone, choose your occasion and gifting style, and mix products
            freely across all Boys, Girls, Modern, and Traditional Indian collections.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F2EDE6] border border-[#E6DFD5] rounded-xl">
          {[
            { num: 1 as const, label: '1. Recipient & Box' },
            { num: 2 as const, label: '2. Mix Products' },
            { num: 3 as const, label: '3. Decorations & Card' },
          ].map((s) => (
            <button
              key={s.num}
              type="button"
              onClick={() => setStep(s.num)}
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                step === s.num
                  ? 'bg-[#1E1B18] text-[#FAF8F5]'
                  : 'text-[#6B625B] hover:text-[#1E1B18]'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {statusNotice && (
        <div
          role="status"
          className="mb-6 px-4 py-2.5 bg-white border border-[#9C7A47] rounded-lg text-xs font-medium text-[#1E1B18]"
        >
          {statusNotice}
        </div>
      )}

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          {step === 1 && (
            <div className="bg-white border border-[#E6DFD5] rounded-2xl p-6 sm:p-8 space-y-8">
              {/* Recipient, Occasion & Style */}
              <div className="space-y-5 pb-6 border-b border-[#F2EDE6]">
                <div>
                  <h2 className="font-display text-2xl text-[#1E1B18] mb-1">
                    Who Are You Gifting For?
                  </h2>
                  <p className="text-xs text-[#6B625B] mb-3">
                    You can still mix products from any collection in Step 2 regardless of who you select here.
                  </p>
                  <div className="grid grid-cols-3 gap-3">
                    {(
                      [
                        { id: 'girl', label: 'Girl', note: 'Jewellery, Korean, beauty & more' },
                        { id: 'boy', label: 'Boy', note: 'Watches, grooming, tech & more' },
                        { id: 'anyone', label: 'Anyone', note: 'Mix freely across all styles' },
                      ] as const
                    ).map((opt) => {
                      const active = builderRecipient === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setBuilderRecipient(opt.id)}
                          className={`text-left p-3.5 rounded-xl border transition-all ${
                            active
                              ? 'border-[#1E1B18] bg-[#FAF8F5] ring-1 ring-[#1E1B18]'
                              : 'border-[#E6DFD5] hover:border-[#CBBBA4]'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold text-[#1E1B18]">{opt.label}</span>
                            {active && <Check className="w-3.5 h-3.5 text-[#9C7A47]" />}
                          </div>
                          <p className="text-[11px] text-[#6B625B] mt-1">{opt.note}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="builder-occasion"
                      className="block text-xs font-semibold text-[#1E1B18] mb-1.5"
                    >
                      Occasion
                    </label>
                    <select
                      id="builder-occasion"
                      value={selectedOccasion}
                      onChange={(e) => setSelectedOccasion(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg focus:outline-none focus:border-[#9C7A47]"
                    >
                      {BUILDER_OCCASIONS.map((occ) => (
                        <option key={occ} value={occ}>
                          {occ}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="builder-style"
                      className="block text-xs font-semibold text-[#1E1B18] mb-1.5"
                    >
                      Gifting Style
                    </label>
                    <select
                      id="builder-style"
                      value={selectedGiftingStyle}
                      onChange={(e) => setSelectedGiftingStyle(e.target.value as GiftStyleTag)}
                      className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg focus:outline-none focus:border-[#9C7A47]"
                    >
                      {STYLE_FILTER_OPTIONS.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Packaging Style */}
              <div>
                <h2 className="font-display text-2xl text-[#1E1B18] mb-1">
                  Select Your Hamper Packaging Style
                </h2>
                <p className="text-xs text-[#6B625B] mb-4">
                  Choose contemporary linen, seagrass, walnut, or Traditional Indian brocade &amp; brass trunks.
                </p>

                <div className="grid sm:grid-cols-3 gap-4">
                  {BUILDER_BOX_STYLES.map((box) => {
                    const active = selectedBox.id === box.id;
                    return (
                      <button
                        key={box.id}
                        type="button"
                        onClick={() => setSelectedBox(box)}
                        className={`text-left p-4 rounded-xl border transition-all ${
                          active
                            ? 'border-[#1E1B18] bg-[#FAF8F5] ring-1 ring-[#1E1B18]'
                            : 'border-[#E6DFD5] bg-white hover:border-[#CBBBA4]'
                        }`}
                      >
                        <div
                          className="w-full h-14 rounded-lg mb-3 border flex items-center justify-center"
                          style={{
                            backgroundColor: box.surfaceHex,
                            borderColor: box.borderHex,
                          }}
                        >
                          <Package className="w-5 h-5" style={{ color: box.accentHex }} />
                        </div>
                        <p className="text-sm font-semibold text-[#1E1B18]">{box.name}</p>
                        <p className="text-[11px] text-[#6B625B] mt-1">{box.material}</p>
                        <p className="text-xs font-semibold text-[#755B49] mt-2 tabular-nums">
                          {formatINR(box.basePrice)}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Box Capacity */}
              <div className="border-t border-[#F2EDE6] pt-6">
                <h3 className="font-display text-2xl text-[#1E1B18] mb-1">Choose Box Capacity</h3>
                <p className="text-xs text-[#6B625B] mb-4">
                  Select how many individual gifts your hamper tray will hold.
                </p>

                <div className="grid sm:grid-cols-3 gap-4">
                  {BUILDER_BOX_SIZES.map((sz) => {
                    const active = selectedSize.id === sz.id;
                    return (
                      <button
                        key={sz.id}
                        type="button"
                        onClick={() => handleSizeChange(sz)}
                        className={`text-left p-4 rounded-xl border transition-all ${
                          active
                            ? 'border-[#1E1B18] bg-[#FAF8F5] ring-1 ring-[#1E1B18]'
                            : 'border-[#E6DFD5] bg-white hover:border-[#CBBBA4]'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-semibold text-[#1E1B18]">{sz.name}</span>
                          {active && <Check className="w-4 h-4 text-[#9C7A47]" />}
                        </div>
                        <p className="text-xs text-[#6B625B]">Up to {sz.capacity} items</p>
                        <p className="text-[11px] text-[#8E8278] mt-0.5 tabular-nums">
                          {sz.dimensions}
                        </p>
                        <p className="text-xs font-semibold text-[#755B49] mt-2 tabular-nums">
                          {sz.surcharge === 0 ? 'Included' : `+${formatINR(sz.surcharge)}`}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-6 py-2.5 bg-[#1E1B18] text-[#FAF8F5] text-sm font-medium rounded-lg hover:bg-[#35302B] transition-colors"
                >
                  Continue to Mix Products ({UNIFIED_BUILDER_ITEMS.length}+)
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="bg-white border border-[#E6DFD5] rounded-2xl p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div>
                  <h2 className="font-display text-2xl text-[#1E1B18]">
                    Mix &amp; Match Products Across Collections
                  </h2>
                  <p className="text-xs text-[#6B625B]">
                    Browse {allBuilderItems.length} gifts including all 7 approved skincare brands, chocolates, candles, mugs &amp; accessories — drag into the tray or click + Add.
                  </p>
                </div>
              </div>

              {/* Collection Source Filter */}
              <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F2EDE6] border border-[#E6DFD5] rounded-lg mb-3">
                {(
                  [
                    { id: 'All', label: 'All (Mix Freely)' },
                    { id: 'Skincare', label: 'Skincare Brands' },
                    { id: 'Boys', label: 'Boys Collection' },
                    { id: 'Girls', label: 'Girls Collection' },
                    { id: 'Modern', label: 'Modern' },
                    { id: 'Traditional', label: 'Traditional Indian' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setSourceFilter(opt.id);
                      if (opt.id !== 'Skincare' && opt.id !== 'All') {
                        setSelectedSkincareBrands([]);
                      }
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                      sourceFilter === opt.id
                        ? opt.id === 'Traditional'
                          ? 'bg-[#4A1D24] text-[#FBF7F0]'
                          : 'bg-white text-[#1E1B18] shadow-xs'
                        : 'text-[#6B625B] hover:text-[#1E1B18]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {/* Multi-Select Skincare Brand Filter (visible on Skincare or All tabs) */}
              {(sourceFilter === 'Skincare' || sourceFilter === 'All') && (
                <div className="mb-3 p-3 rounded-xl bg-[#FAF8F5] border border-[#E9DCCB] space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] font-medium text-[#755B49]">
                      Filter by Skincare Brand (select one or multiple)
                    </p>
                    {selectedSkincareBrands.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setSelectedSkincareBrands([])}
                        className="text-[11px] font-medium text-[#755B49] hover:text-[#403027] underline underline-offset-4"
                      >
                        Clear Brands
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {APPROVED_SKINCARE_BRANDS.map((brand) => {
                      const active = selectedSkincareBrands.includes(brand);
                      return (
                        <button
                          key={brand}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleBuilderBrand(brand)}
                          className={`px-2.5 py-1 text-[11px] rounded-lg border transition-colors whitespace-nowrap ${
                            active
                              ? 'bg-[#403027] text-[#F8F3EC] border-[#403027] font-medium'
                              : 'bg-white text-[#403027] border-[#E9DCCB] hover:border-[#D9B7B0]'
                          }`}
                        >
                          {brand}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Search & Category */}
              <div className="grid sm:grid-cols-5 gap-2.5 mb-4 pb-4 border-b border-[#F2EDE6]">
                <div className="relative sm:col-span-3">
                  <Search className="w-3.5 h-3.5 text-[#6B625B] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={itemSearch}
                    onChange={(e) => setItemSearch(e.target.value)}
                    placeholder="Search watch, chain, lip gloss, coffee, lamp, rudraksha..."
                    aria-label="Search custom hamper items"
                    className="w-full pl-8 pr-3 py-2 text-xs bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg focus:outline-none focus:border-[#9C7A47]"
                  />
                </div>
                <select
                  value={itemCategoryFilter}
                  onChange={(e) =>
                    setItemCategoryFilter(e.target.value as BuilderItemCategory | 'All')
                  }
                  aria-label="Filter gift items by category"
                  className="sm:col-span-2 px-3 py-2 text-xs font-medium bg-[#FAF8F5] border border-[#E6DFD5] rounded-lg text-[#1E1B18]"
                >
                  <option value="All">All 12 Categories</option>
                  {BUILDER_ITEM_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <p className="text-[11px] text-[#6B625B] mb-3 tabular-nums">
                Showing {filteredCatalogItems.length} products
              </p>

              <div className="grid sm:grid-cols-2 gap-3 max-h-[540px] overflow-y-auto pr-1">
                {filteredCatalogItems.map((item) => {
                  const inTray = trayItems.find((entry) => entry.item.id === item.id);
                  const isDragging = draggingItemId === item.id;
                  const isTradItem = item.styleOrigin === 'Traditional';
                  const skEntry = skincareLookupByBuilderId.get(item.id);
                  const inr = item.priceINR ?? item.price;
                  const wishlistTargetId = skEntry ? skEntry.sk.id : item.id;
                  return (
                    <div
                      key={item.id}
                      draggable
                      onDragStart={(e) => handleDragStartCatalog(e, item.id)}
                      onDragEnd={() => setDraggingItemId(null)}
                      className={`p-3.5 rounded-xl border transition-all cursor-grab active:cursor-grabbing flex items-start justify-between gap-2.5 ${
                        isDragging
                          ? 'opacity-50 border-[#9C7A47] bg-[#FAF8F5]'
                          : 'border-[#E6DFD5] bg-[#FAF8F5]/70 hover:bg-white hover:border-[#CBBBA4]'
                      }`}
                    >
                      <div className="flex items-start gap-2.5 min-w-0 flex-1">
                        <div className="mt-0.5 text-[#9C7A47] shrink-0" aria-hidden="true">
                          <GripVertical className="w-4 h-4" />
                        </div>
                        {(skEntry?.variant.image ?? skEntry?.sk.image ?? item.image) && (
                          <div className="w-11 h-11 rounded-lg bg-white border border-[#E6DFD5] p-1 shrink-0 flex items-center justify-center overflow-hidden">
                            <img
                              src={skEntry?.variant.image ?? skEntry?.sk.image ?? item.image}
                              alt={skEntry ? `${skEntry.sk.brand} ${skEntry.sk.name}` : item.name}
                              loading="lazy"
                              className="w-full h-full object-contain"
                            />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 mb-0.5">
                            {!(skEntry?.variant.image ?? skEntry?.sk.image ?? item.image) && (
                              <span
                                className="w-2.5 h-2.5 rounded-full shrink-0 border border-black/10"
                                style={{ backgroundColor: item.toneHex }}
                              />
                            )}
                            <p className="text-[11px] text-[#6B625B] truncate">
                              {skEntry
                                ? `${skEntry.sk.brand} · ${skEntry.sk.type}`
                                : item.audience === 'boys'
                                ? 'Boys'
                                : item.audience === 'girls'
                                ? 'Girls'
                                : item.category}
                              {isTradItem && (
                                <span className="text-[#8E692C] font-medium"> · Traditional</span>
                              )}
                            </p>
                          </div>
                          <p className="text-sm font-semibold text-[#1E1B18] leading-snug">
                            {skEntry ? skEntry.sk.name : item.name}
                          </p>
                          {skEntry && skEntry.sk.variants.length > 1 ? (
                            <select
                              aria-label={`Choose variant for ${skEntry.sk.name}`}
                              value={skEntry.variant.id}
                              onClick={(e) => e.stopPropagation()}
                              onChange={(e) =>
                                setSkincareVariantMap((prev) => ({
                                  ...prev,
                                  [skEntry.sk.id]: e.target.value,
                                }))
                              }
                              className="mt-1.5 w-full px-2 py-1 text-[11px] bg-white border border-[#E6DFD5] rounded-md text-[#403027] focus:outline-none focus:border-[#755B49]"
                            >
                              {skEntry.sk.variants.map((v) => (
                                <option key={v.id} value={v.id}>
                                  {v.label} — {formatINR(v.samplePriceINR)}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <p className="text-xs text-[#6B625B] mt-0.5 line-clamp-1">
                              {item.unitLabel} · {item.description}
                            </p>
                          )}
                          <p className="text-xs font-semibold text-[#755B49] mt-1.5 tabular-nums">
                            {formatINR(inr)}
                            {inTray && (
                              <span className="text-[#403027] ml-2">({inTray.quantity} in box)</span>
                            )}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2 shrink-0">
                        {onToggleWishlist && (
                          <WishlistHeartButton
                            active={wishlist.includes(wishlistTargetId)}
                            onToggle={() => onToggleWishlist(wishlistTargetId)}
                            productName={item.name}
                            size="sm"
                          />
                        )}
                        <button
                          type="button"
                          onClick={() => addItemToTray(item)}
                          disabled={totalItemCount >= selectedSize.capacity}
                          className="px-2.5 py-1.5 text-xs font-medium bg-white border border-[#DFD6C7] text-[#1E1B18] rounded-lg hover:bg-[#1E1B18] hover:text-[#FAF8F5] disabled:opacity-40 transition-colors shrink-0 whitespace-nowrap"
                        >
                          + Add
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-5 mt-5 border-t border-[#F2EDE6]">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-2 text-xs font-medium text-[#6B625B] hover:text-[#1E1B18]"
                >
                  Back to Recipient &amp; Box
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-6 py-2.5 bg-[#1E1B18] text-[#FAF8F5] text-sm font-medium rounded-lg hover:bg-[#35302B] transition-colors"
                >
                  Continue to Decorations &amp; Card
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="bg-white border border-[#E6DFD5] rounded-2xl p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-display text-2xl text-[#1E1B18] mb-1">
                  Packaging, Decorations &amp; Personalised Message
                </h2>
                <p className="text-xs text-[#6B625B]">
                  Choose interior tissue, satin ribbon, decorative accents, and write your custom note.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-xs font-semibold text-[#1E1B18] mb-2.5">
                    Interior Tissue &amp; Lining
                  </p>
                  <div className="space-y-2">
                    {BUILDER_LININGS.map((lin) => (
                      <button
                        key={lin.name}
                        type="button"
                        onClick={() => setSelectedLining(lin)}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg border text-xs font-medium transition-colors ${
                          selectedLining.name === lin.name
                            ? 'border-[#1E1B18] bg-[#FAF8F5] text-[#1E1B18]'
                            : 'border-[#E6DFD5] text-[#6B625B] hover:border-[#CBBBA4]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className="w-4 h-4 rounded-full border border-black/15"
                            style={{ backgroundColor: lin.hex }}
                          />
                          {lin.name}
                        </span>
                        {selectedLining.name === lin.name && (
                          <Check className="w-3.5 h-3.5 text-[#9C7A47]" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#1E1B18] mb-2.5">
                    Silk / Velvet Ribbon Finish
                  </p>
                  <div className="space-y-2">
                    {BUILDER_RIBBONS.map((rib) => (
                      <button
                        key={rib.name}
                        type="button"
                        onClick={() => setSelectedRibbon(rib)}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg border text-xs font-medium transition-colors ${
                          selectedRibbon.name === rib.name
                            ? 'border-[#1E1B18] bg-[#FAF8F5] text-[#1E1B18]'
                            : 'border-[#E6DFD5] text-[#6B625B] hover:border-[#CBBBA4]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className="w-4 h-4 rounded-full border border-black/15"
                            style={{ backgroundColor: rib.hex }}
                          />
                          {rib.name}
                        </span>
                        {selectedRibbon.name === rib.name && (
                          <Check className="w-3.5 h-3.5 text-[#9C7A47]" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Decorations Add-ons */}
              <div className="border-t border-[#F2EDE6] pt-5">
                <p className="text-xs font-semibold text-[#1E1B18] mb-2.5">
                  Optional Decorative Finishing Accents
                </p>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {BUILDER_DECORATIONS.map((dec) => {
                    const active = selectedDecorationIds.includes(dec.id);
                    return (
                      <button
                        key={dec.id}
                        type="button"
                        onClick={() => toggleDecoration(dec.id)}
                        className={`text-left p-3 rounded-xl border transition-colors ${
                          active
                            ? 'border-[#1E1B18] bg-[#FAF8F5]'
                            : 'border-[#E6DFD5] hover:border-[#CBBBA4]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[#1E1B18]">{dec.name}</span>
                          <span className="text-[11px] font-semibold text-[#9C7A47] tabular-nums shrink-0">
                            +{formatINR(dec.feeINR)}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#6B625B] mt-0.5">{dec.description}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Make It Personal: Greeting Card Studio & Add Your Memories */}
              <div className="border-t border-[#F2EDE6] pt-6 space-y-5">
                <MakeItPersonalStudio
                  value={personalization}
                  onChange={setPersonalization}
                  occasion={selectedOccasion}
                  initialTab={initialPersonalTab}
                  tabToken={navToken}
                />

                <div className="bg-[#FAF8F5] border border-[#E6DFD5] rounded-xl p-4">
                  <label className="flex items-center justify-between gap-3 cursor-pointer">
                    <span className="flex items-center gap-2.5 text-sm font-medium text-[#1E1B18]">
                      <input
                        type="checkbox"
                        checked={includeMonogram}
                        onChange={(e) => setIncludeMonogram(e.target.checked)}
                        className="accent-[#9C7A47]"
                      />
                      <span>Add Gold Foil Monogram on Box Lid &amp; Ribbon</span>
                    </span>
                    <span className="text-xs font-semibold text-[#755B49] tabular-nums">
                      +{formatINR(MONOGRAM_FEE_INR)}
                    </span>
                  </label>

                  {includeMonogram && (
                    <input
                      type="text"
                      maxLength={16}
                      value={monogramText}
                      onChange={(e) => setMonogramText(e.target.value)}
                      placeholder="Initials or short name (max 16 chars)"
                      className="mt-3 w-full px-3 py-2 text-sm bg-white border border-[#DFD6C7] rounded-lg focus:outline-none focus:border-[#9C7A47]"
                    />
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-4 py-2 text-xs font-medium text-[#6B625B] hover:text-[#1E1B18]"
                >
                  Back to Gift Items
                </button>
                <button
                  type="button"
                  onClick={handleFinishAndAddToBag}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#1E1B18] text-[#FAF8F5] text-sm font-medium rounded-lg hover:bg-[#35302B] transition-colors tabular-nums"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add Custom Hamper · {formatINR(totalPriceINR)}</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Live Interactive Drag-and-Drop Hamper Tray */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24">
          <div className="bg-white border border-[#E6DFD5] rounded-2xl p-6">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs text-[#9C7A47] font-medium">
                  For {builderRecipient === 'boy' ? 'Boy' : builderRecipient === 'girl' ? 'Girl' : 'Anyone'} · {selectedOccasion} · {selectedGiftingStyle}
                </p>
                <h3 className="font-display text-2xl text-[#1E1B18]">{selectedBox.name}</h3>
              </div>
              <span className="text-xs font-mono text-[#6B625B] tabular-nums">
                {totalItemCount}/{selectedSize.capacity}
              </span>
            </div>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsTrayDragOver(true);
              }}
              onDragLeave={() => setIsTrayDragOver(false)}
              onDrop={(e) => handleTrayDrop(e)}
              className={`rounded-xl p-4 transition-all border-2 relative overflow-hidden ${
                isTrayDragOver
                  ? 'ring-2 ring-[#9C7A47] border-[#9C7A47]'
                  : 'border-dashed'
              }`}
              style={{
                backgroundColor: selectedLining.hex,
                borderColor: isTrayDragOver ? '#9C7A47' : selectedBox.borderHex,
              }}
            >
              <div
                className="h-2.5 w-full rounded-full mb-4"
                style={{ backgroundColor: selectedRibbon.hex }}
                title={`Ribbon: ${selectedRibbon.name}`}
              />

              {includeMonogram && monogramText.trim() && (
                <div className="mb-3 text-center">
                  <span className="font-display italic text-sm tracking-wider text-[#6F5333] border-b border-[#B5925B] pb-0.5">
                    {monogramText.trim()}
                  </span>
                </div>
              )}

              {trayItems.length === 0 ? (
                <div className="py-12 text-center">
                  <Sparkles className="w-6 h-6 text-[#9C7A47] mx-auto mb-2" />
                  <p className="text-sm font-semibold text-[#1E1B18]">Drop gift items here</p>
                  <p className="text-xs text-[#6B625B] mt-1">
                    Drag items from Step 2 or click + Add to fill your {selectedSize.name}.
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {trayItems.map((entry, idx) => {
                    const entryINR = (entry.item.priceINR ?? entry.item.price) * entry.quantity;
                    return (
                      <div
                        key={entry.item.id}
                        draggable
                        onDragStart={(e) => handleDragStartTray(e, entry.item.id)}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          e.stopPropagation();
                          handleTrayDrop(e, idx);
                        }}
                        className="bg-white/95 border border-[#E6DFD5] rounded-lg p-2.5 flex items-center justify-between gap-2 shadow-2xs cursor-grab active:cursor-grabbing"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <GripVertical className="w-3.5 h-3.5 text-[#A69B90] shrink-0" />
                          {entry.item.image ? (
                            <div className="w-8 h-8 rounded-md bg-white border border-[#E6DFD5] p-0.5 shrink-0 flex items-center justify-center overflow-hidden">
                              <img
                                src={entry.item.image}
                                alt={entry.item.name}
                                loading="lazy"
                                className="w-full h-full object-contain"
                              />
                            </div>
                          ) : (
                            <span
                              className="w-2.5 h-2.5 rounded-full shrink-0 border border-black/10"
                              style={{ backgroundColor: entry.item.toneHex }}
                            />
                          )}
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-[#1E1B18] truncate">
                              {entry.item.name}
                            </p>
                            <p className="text-[11px] text-[#6B625B] tabular-nums">
                              {formatINR(entryINR)}
                              {entry.item.audience === 'boys' && (
                                <span className="text-[#4F5D6B]"> · Boys</span>
                              )}
                              {entry.item.audience === 'girls' && (
                                <span className="text-[#8C5E58]"> · Girls</span>
                              )}
                              {entry.item.styleOrigin === 'Traditional' && (
                                <span className="text-[#8E692C] font-medium"> · Traditional</span>
                              )}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => updateItemQty(entry.item.id, -1)}
                            aria-label={`Decrease quantity of ${entry.item.name}`}
                            className="p-1 rounded hover:bg-[#FAF8F5] text-[#6B625B]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-semibold w-4 text-center tabular-nums">
                            {entry.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateItemQty(entry.item.id, 1)}
                            aria-label={`Increase quantity of ${entry.item.name}`}
                            className="p-1 rounded hover:bg-[#FAF8F5] text-[#6B625B]"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeItemFromTray(entry.item.id)}
                            aria-label={`Remove ${entry.item.name}`}
                            className="p-1 rounded hover:bg-[#F7EFEF] text-[#8E3B46] ml-0.5"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })}

                  {capacityRemaining > 0 && (
                    <div className="border border-dashed border-[#CBBBA4] rounded-lg py-2 px-3 text-center text-[11px] text-[#6B625B]">
                      {capacityRemaining} empty {capacityRemaining === 1 ? 'slot' : 'slots'} available — drag more gifts here
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="mt-5 pt-4 border-t border-[#E9DCCB] space-y-2 text-xs">
              <div className="flex justify-between text-[#755B49]">
                <span>
                  {selectedBox.name} ({selectedSize.name})
                </span>
                <span className="tabular-nums">
                  {formatINR(selectedBox.basePrice + selectedSize.surcharge)}
                </span>
              </div>
              <div className="flex justify-between text-[#755B49]">
                <span>Selected Gifts ({totalItemCount})</span>
                <span className="tabular-nums">
                  {formatINR(
                    trayItems.reduce(
                      (sum, entry) =>
                        sum + (entry.item.priceINR ?? entry.item.price) * entry.quantity,
                      0
                    )
                  )}
                </span>
              </div>
              {selectedDecorations.length > 0 && (
                <div className="flex justify-between text-[#755B49]">
                  <span>Decorations ({selectedDecorations.length})</span>
                  <span className="tabular-nums">
                    {formatINR(selectedDecorations.reduce((s, d) => s + d.feeINR, 0))}
                  </span>
                </div>
              )}
              {includeMonogram && (
                <div className="flex justify-between text-[#755B49]">
                  <span>Gold Foil Monogramming</span>
                  <span className="tabular-nums">{formatINR(MONOGRAM_FEE_INR)}</span>
                </div>
              )}
              {memoriesFeeINR > 0 && (
                <div className="flex justify-between text-[#755B49]">
                  <span>Add Your Memories ({personalization.memories.photos.length})</span>
                  <span className="tabular-nums">{formatINR(memoriesFeeINR)}</span>
                </div>
              )}
              <div className="flex justify-between items-baseline text-base font-semibold text-[#403027] pt-2 border-t border-[#E9DCCB]">
                <span>Estimated Total</span>
                <span className="tabular-nums text-right">
                  {formatINR(totalPriceINR)}
                  <span className="block text-[11px] font-normal text-[#755B49]">
                    Inclusive of GST
                  </span>
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleFinishAndAddToBag}
              className="mt-5 w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#1E1B18] text-[#FAF8F5] text-sm font-medium rounded-lg hover:bg-[#35302B] transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add Custom Hamper to Bag</span>
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
};
