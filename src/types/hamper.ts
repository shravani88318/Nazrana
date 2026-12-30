export type HamperCategory =
  | 'Birthday Hampers'
  | 'Anniversary Hampers'
  | 'Wedding Hampers'
  | "Valentine's Day Hampers"
  | 'Festival Hampers'
  | 'Corporate Gift Hampers'
  | 'Baby Shower Hampers'
  | 'Thank You Hampers'
  | 'Chocolate Hampers'
  | 'Beauty and Skincare Hampers'
  | 'Luxury Hampers'
  | 'Customized Hampers';

export type BuilderItemCategory =
  | 'Chocolates'
  | 'Flowers'
  | 'Soft toys'
  | 'Skincare products'
  | 'Perfumes'
  | 'Candles'
  | 'Accessories'
  | 'Snacks'
  | 'Dry fruits'
  | 'Personalized products'
  | 'Greeting cards'
  | 'Other gift items';

export type StyleCollectionId =
  | 'modern-aesthetic'
  | 'traditional-indian'
  | 'luxury'
  | 'personalised'
  | 'minimalist'
  | 'cute-coquette'
  | 'hobby-interest'
  | 'festive-celebration';

export type GiftRecipient = 'her' | 'him' | 'anyone';

export type GiftStyleTag =
  | 'Modern'
  | 'Traditional'
  | 'Luxury'
  | 'Minimalist'
  | 'Personalised'
  | 'Cute & Aesthetic'
  | 'Festive';

export type TraditionalSubcollection =
  | 'Traditional Gifts for Her'
  | 'Traditional Gifts for Him'
  | 'Festive Hampers'
  | 'Wedding Hampers'
  | 'Bridesmaid Hampers'
  | 'Housewarming Hampers'
  | 'Diwali Hampers'
  | 'Rakhi Hampers'
  | 'Haldi and Mehendi Hampers';

export interface StyleCollectionMeta {
  id: StyleCollectionId;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  heroImage: string;
  cardImage: string;
  imagePosition?: string;
  accentLabel: string;
  isTraditional?: boolean;
  styleTag: GiftStyleTag;
}

export type PackagingStyleId =
  | 'gift-box'
  | 'woven-basket'
  | 'wooden-crate'
  | 'brocade-box'
  | 'brass-trunk';

export type OrderStatus =
  | 'confirmed'
  | 'crafting'
  | 'quality_check'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled';

export type PaymentMethod = 'card' | 'upi' | 'wallet' | 'cod';
export type PaymentStatus = 'paid' | 'cod_pending' | 'refunded';
export type LoyaltyTier = 'Silver' | 'Gold' | 'Platinum';

export interface HamperProduct {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  category: HamperCategory;
  occasions: string[];
  price: number;
  image: string;
  includes: string[];
  tag?: 'Featured' | 'Best Seller' | 'New Arrival' | 'Personalized';
  popularity: number;
  inStock: boolean;
  personalizable: boolean;
  styleCollection: StyleCollectionId;
  styleTags: GiftStyleTag[];
  recipient: GiftRecipient[];
  traditionalSubcollection?: TraditionalSubcollection;
  isTraditional?: boolean;
  priceINR?: number;
  audience?: 'boys' | 'girls' | 'anyone';
  traditionalBoysSubcollection?: BoysTraditionalSubcollection;
  hamperTheme?: string;
}

export type BoysTraditionalSubcollection =
  | 'Rakhi gifting'
  | 'Diwali gifting'
  | 'Wedding gifting'
  | 'Engagement gifting'
  | 'Festive gifting'
  | 'Traditional birthday hampers';

export type AudienceSectionId =
  | 'jewellery-accessories'
  | 'grooming-care'
  | 'fashion-lifestyle'
  | 'tech-gadgets'
  | 'coffee-treats'
  | 'stationery-hobbies'
  | 'personalised-gifts'
  | 'traditional-gifting'
  | 'hair-cute-extras'
  | 'beauty-skincare';

export interface AudienceCategoryMeta {
  id: AudienceSectionId;
  code: string;
  title: string;
  shortTitle: string;
  tagline: string;
  image: string;
  isTraditional?: boolean;
}

export interface AudienceProductItem {
  id: string;
  name: string;
  audience: 'boys' | 'girls';
  sectionId: AudienceSectionId;
  sectionTitle: string;
  builderCategory: BuilderItemCategory;
  priceINR: number;
  price: number;
  unitLabel: string;
  description: string;
  image: string;
  toneHex: string;
  isTraditional?: boolean;
  styleOrigin: 'Modern' | 'Traditional' | 'Universal';
}

export interface BuilderDecorationOption {
  id: string;
  name: string;
  description: string;
  fee: number;
  feeINR: number;
}

export interface BuilderBoxStyle {
  id: PackagingStyleId;
  name: string;
  material: string;
  description: string;
  basePrice: number;
  accentHex: string;
  surfaceHex: string;
  borderHex: string;
}

export interface BuilderBoxSize {
  id: 'petite' | 'classic' | 'grand';
  name: string;
  capacity: number;
  surcharge: number;
  dimensions: string;
}

export interface BuilderItem {
  id: string;
  name: string;
  category: BuilderItemCategory;
  price: number;
  unitLabel: string;
  description: string;
  toneHex: string;
  styleOrigin?: 'Modern' | 'Traditional' | 'Universal';
  recipient?: GiftRecipient[];
  priceINR?: number;
  audience?: 'boys' | 'girls' | 'universal';
  sectionGroup?: string;
  image?: string;
}

export interface CustomHamperSlotItem {
  item: BuilderItem;
  quantity: number;
}

export interface CustomHamperConfig {
  boxStyle: BuilderBoxStyle;
  boxSize: BuilderBoxSize;
  liningName: string;
  liningHex: string;
  ribbonName: string;
  ribbonHex: string;
  items: CustomHamperSlotItem[];
  recipientName: string;
  greetingMessage: string;
  monogramText: string;
  includeMonogram: boolean;
}

export interface CartItem {
  id: string;
  type: 'ready' | 'custom';
  productId?: string;
  name: string;
  subtitle: string;
  image: string;
  unitPrice: number;
  priceINR?: number;
  quantity: number;
  giftNote?: string;
  customConfig?: {
    boxName: string;
    sizeName: string;
    liningName: string;
    ribbonName: string;
    recipientName: string;
    occasion?: string;
    giftingStyle?: string;
    decorations?: string[];
    monogramText?: string;
    includedItems: { id: string; name: string; category: string; quantity: number; price: number }[];
  };
  personalization?: PersonalizationConfig;
  outfitOptions?: OutfitCartSelection;
}

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  mobile: string;
  loyaltyPoints: number;
  loyaltyTier: LoyaltyTier;
  wishlist: string[];
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface SavedAddress {
  id: string;
  userId: string;
  label: string;
  recipientName: string;
  mobile: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  isDefault: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface OrderItemPayload {
  id: string;
  name: string;
  type: 'ready' | 'custom';
  quantity: number;
  unitPrice: number;
  summary: string;
}

export type GiftWrapPaperId =
  | 'ivory-linen'
  | 'obsidian-noir'
  | 'champagne-jacquard'
  | 'florentine-vellum';

export type GiftRibbonId =
  | 'champagne-satin'
  | 'obsidian-velvet'
  | 'antique-rose'
  | 'ivory-grosgrain';

export type WaxSealColorId =
  | 'burnished-gold'
  | 'vintage-bordeaux'
  | 'ivory-pearl'
  | 'obsidian-wax'
  | 'aged-bronze';

export type WaxSealMotifId = 'monogram' | 'olive' | 'crest' | 'rose';

export interface GiftWrapPaperOption {
  id: GiftWrapPaperId;
  name: string;
  finish: string;
  description: string;
  fee: number;
  baseHex: string;
  patternHex: string;
  textHex: string;
  patternType: 'linen' | 'pinstripe' | 'jacquard' | 'botanical';
}

export interface GiftRibbonOption {
  id: GiftRibbonId;
  name: string;
  material: string;
  hex: string;
  sheenHex: string;
}

export interface WaxSealColorOption {
  id: WaxSealColorId;
  name: string;
  hex: string;
  rimHex: string;
  highlightHex: string;
  stampHex: string;
}

export interface WaxSealMotifOption {
  id: WaxSealMotifId;
  name: string;
  description: string;
}

export interface GiftWrappingSelection {
  paperId: GiftWrapPaperId;
  paperName: string;
  paperFee: number;
  ribbonId: GiftRibbonId;
  ribbonName: string;
  waxSealEnabled: boolean;
  waxSealColorId: WaxSealColorId;
  waxSealColorName: string;
  waxSealMotif: WaxSealMotifId;
  waxSealMonogram: string;
  waxSealFee: number;
  totalFee: number;
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  customerMobile: string;
  items: OrderItemPayload[];
  deliveryDate: string;
  deliverySlot: string;
  deliveryAddress: {
    label?: string;
    recipientName: string;
    street: string;
    city: string;
    state: string;
    postalCode: string;
    mobile: string;
  };
  giftNote: string;
  giftWrapping?: GiftWrappingSelection;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  paymentLast4: string;
  promoCode: string;
  subtotal: number;
  discountAmount: number;
  loyaltyPointsUsed: number;
  loyaltyPointsEarned: number;
  shippingFee: number;
  totalAmount: number;
  status: OrderStatus;
  trackingNote: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CatalogOverride {
  productId: string;
  inStock: boolean;
  priceOverride: number;
  featured: boolean;
  updatedAt?: unknown;
}

export interface CorporateInquiry {
  id: string;
  companyName: string;
  contactName: string;
  email: string;
  mobile: string;
  quantity: number;
  budgetPerHamper: number;
  occasion: string;
  notes: string;
  status: 'new' | 'contacted' | 'quoted' | 'closed';
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type MessageTone =
  | 'Heartfelt'
  | 'Romantic'
  | 'Cute'
  | 'Funny'
  | 'Emotional'
  | 'Friendship'
  | 'Birthday Wishes'
  | 'Anniversary Wishes'
  | 'Thank You'
  | 'Congratulations';

export type GreetingCardDesignId =
  | 'minimalist-elegant'
  | 'floral-garden'
  | 'soft-pink'
  | 'cute-coquette'
  | 'luxury-champagne'
  | 'birthday-celebration'
  | 'romantic-love'
  | 'traditional-indian'
  | 'pastel-aesthetic'
  | 'modern-typography';

export type CardFontFamily =
  | 'elegant-script'
  | 'handwritten'
  | 'classic-serif'
  | 'modern-sans'
  | 'romantic-calligraphy';

export type CardFontStyle = 'regular' | 'italic' | 'bold';
export type CardFontSize = 'sm' | 'md' | 'lg';
export type CardTextAlign = 'left' | 'center' | 'right';

export interface GreetingCardDesignOption {
  id: GreetingCardDesignId;
  name: string;
  subtitle: string;
  accentHex: string;
  surfaceHex: string;
  borderHex: string;
  insideBgHex: string;
  textDefaultHex: string;
  image?: string;
  vectorStyle?: 'minimalist' | 'soft-pink' | 'pastel' | 'modern-typo';
  frontCaption: string;
}

export interface GreetingCardConfig {
  designId: GreetingCardDesignId;
  tone: MessageTone;
  message: string;
  recipientName: string;
  senderName: string;
  fontFamily: CardFontFamily;
  fontStyle: CardFontStyle;
  fontSize: CardFontSize;
  textColor: string;
  textAlign: CardTextAlign;
}

export type PhotoPrintStyle =
  | 'polaroid'
  | 'photo-strip'
  | 'mini-prints'
  | 'mini-album';

export type AlbumCoverId =
  | 'ivory-linen'
  | 'dusty-rose'
  | 'champagne-foil'
  | 'heritage-maroon';

export interface MemoryPhotoItem {
  id: string;
  name: string;
  mimeType: string;
  sizeBytes: number;
  dataUrl: string;
  caption: string;
  zoom: number;
  offsetX: number;
  offsetY: number;
  rotation: number;
  quantity: number;
}

export interface MemoriesConfig {
  enabled: boolean;
  style: PhotoPrintStyle;
  albumCoverId: AlbumCoverId;
  albumTitle: string;
  photos: MemoryPhotoItem[];
}

export interface PersonalizationConfig {
  card: GreetingCardConfig;
  memories: MemoriesConfig;
}

export type CuratedCollectionSlug =
  | 'the-outfit-affair'
  | 'self-care-sundays'
  | 'bestie-forever'
  | 'corporate-elegance'
  | 'desi-traditions'
  | 'love-notes'
  | 'little-luxuries';

export interface CuratedCollectionMeta {
  slug: CuratedCollectionSlug;
  name: string;
  tagline?: string;
  category: string;
  shortDescription: string;
  emotionalDescription: string;
  image: string;
  bannerBgHex: string;
  accentHex: string;
  highlights: string[];
  productIds: string[];
  isTraditional?: boolean;
  isFlagship?: boolean;
}

export type ClothingSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';

export type ClothingTypeOption =
  | 'Sweater'
  | 'Cardigan'
  | 'Hoodie'
  | 'Sweatshirt'
  | 'Shirt'
  | 'T-shirt'
  | 'Top'
  | 'Satin Robe';

export type OutfitAudienceTag = 'For Her' | 'For Him' | 'For Couples' | 'Unisex';

export type OutfitFilterTag =
  | 'For Her'
  | 'For Him'
  | 'For Couples'
  | 'Unisex'
  | 'Clothing'
  | 'Accessories'
  | 'Cozy Gifts'
  | 'Budget';

export type OutfitSectionKey =
  | 'featured'
  | 'cozy-comfort'
  | 'fashion-accessories'
  | 'for-her'
  | 'for-him'
  | 'couples'
  | 'winter-essentials'
  | 'bestsellers'
  | 'new-arrivals';

export interface ClothingColorOption {
  id: string;
  name: string;
  hex: string;
  available: boolean;
}

export interface OutfitSizeStock {
  size: ClothingSize;
  available: boolean;
}

export interface OutfitAddOnOption {
  id: string;
  label: string;
  category: 'Chocolates' | 'Flowers' | 'Accessories';
  description: string;
  priceINR: number;
}

export interface OutfitCartSelection {
  size?: ClothingSize;
  secondSize?: ClothingSize;
  colorName?: string;
  colorHex?: string;
  clothingType?: ClothingTypeOption;
  greetingCardName: string;
  personalMessage: string;
  wrappingPaperName: string;
  wrappingFeeINR: number;
  ribbonColorName: string;
  ribbonHex: string;
  addOns: { id: string; label: string; priceINR: number }[];
}

export interface OutfitReview {
  id: string;
  productId: string;
  authorName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface OutfitHamperProduct extends HamperProduct {
  /** Editable hamper concept code (A–L) */
  conceptCode: string;
  /** Multiple high-resolution local images for the product detail gallery */
  images: string[];
  /** Optional MRP original price in INR for showing savings */
  originalPriceINR?: number;
  /** Short emotional hook shown under title */
  highlightLine: string;
  /** Which section shelves this hamper appears in */
  sections: OutfitSectionKey[];
  /** Audience & category filter tags */
  filterTags: OutfitFilterTag[];
  /** Primary audience classification */
  audienceTag: OutfitAudienceTag;
  /** Whether the hamper contains wearable clothing requiring size/colour selection */
  hasClothing: boolean;
  /** True for couple matching apparel sets (shows Partner 1 + Partner 2 size selector) */
  isCoupleSet?: boolean;
  /** Available clothing type options */
  clothingTypes?: ClothingTypeOption[];
  /** Per-size availability (unavailable sizes render as disabled) */
  sizes?: OutfitSizeStock[];
  /** Color swatch options */
  colors?: ClothingColorOption[];
  /** Itemized list with optional note for easy future editing */
  includedDetails: { item: string; note?: string }[];
  /** Approximate dispatch timeline note */
  dispatchNote: string;
}


