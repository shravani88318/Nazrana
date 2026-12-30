import { BuilderItem, HamperProduct } from '../types/hamper';

// Genuine official front-facing brand product packshots stored locally in /public/assets/skincare/.
// Every brand card, product card, variant selector, detail modal, hamper collage, wishlist, cart,
// and hamper builder thumbnail references these real product photographs (zero AI packaging).
export const IMG_BRAND_NIVEA = '/assets/skincare/nivea-soft.png';
export const IMG_BRAND_DOTKEY = '/assets/skincare/dotkey-strawberry-moist.jpg';
export const IMG_BRAND_MAMAEARTH = '/assets/skincare/mamaearth-ubtan-fw-100.jpg';
export const IMG_BRAND_MINIMALIST = '/assets/skincare/minimalist-hyaluronic.png';
export const IMG_BRAND_LANEIGE = '/assets/skincare/laneige-lsm-berry.jpg';
export const IMG_BRAND_PLUM = '/assets/skincare/plum-vanilla-caramello-edp.jpg';
export const IMG_BRAND_MCAFFEINE = '/assets/skincare/mcaffeine-coffee-scrub.jpg';

export type ApprovedSkincareBrand =
  | 'NIVEA'
  | 'Dot & Key'
  | 'Mamaearth'
  | 'Minimalist'
  | 'Laneige'
  | 'Plum'
  | 'mCaffeine';

export type BrandSlug =
  | 'nivea'
  | 'dot-and-key'
  | 'mamaearth'
  | 'minimalist'
  | 'laneige'
  | 'plum'
  | 'mcaffeine';

export type SkincarePackFormat =
  | 'Jar'
  | 'Mini Jar'
  | 'Pump Bottle'
  | 'Bottle'
  | 'Tube'
  | 'Dropper Bottle'
  | 'Mist Bottle'
  | 'Lip Stick'
  | 'Lip Tube'
  | 'Glass Spray'
  | 'Tub';

export const APPROVED_SKINCARE_BRANDS: ApprovedSkincareBrand[] = [
  'NIVEA',
  'Dot & Key',
  'Mamaearth',
  'Minimalist',
  'Laneige',
  'Plum',
  'mCaffeine',
];

export interface SkincareBrandProfile {
  slug: BrandSlug;
  name: ApprovedSkincareBrand;
  monogram: string;
  tagline: string;
  shortDescription: string;
  editorialDescription: string;
  image: string;
  surfaceHex: string;
  accentHex: string;
  borderHex: string;
  signatureFocus: string;
  indiaAvailabilityNote: string;
  officialDomain: string;
}

export const SKINCARE_BRAND_PROFILES: SkincareBrandProfile[] = [
  {
    slug: 'nivea',
    name: 'NIVEA',
    monogram: 'NV',
    tagline: 'Timeless everyday comfort & hydration',
    shortDescription: 'Gentle daily moisturising creams, nourishing body milk, and classic lip care staples loved across India.',
    editorialDescription:
      'Known across Indian households for gentle, comforting hydration in every season, these NIVEA essentials pair effortlessly into everyday care boxes, thoughtful sibling gifts, and classic self-care hampers.',
    image: IMG_BRAND_NIVEA,
    surfaceHex: '#F3F5F8',
    accentHex: '#2C4A6B',
    borderHex: '#D8DFE7',
    signatureFocus: 'Moisturisers · Body Care · Lip Care',
    indiaAvailabilityNote: 'Widely available across Indian retail stores & pharmacies',
    officialDomain: 'nivea.in',
  },
  {
    slug: 'dot-and-key',
    name: 'Dot & Key',
    monogram: 'DK',
    tagline: 'Playful fruit-forward hydration & SPF',
    shortDescription: 'Lightweight sunscreens, ceramide barrier creams, strawberry gel moisturisers, and SPF lip care.',
    editorialDescription:
      'Modern Indian skincare made for humid days and joyful gifting. Expect soft blush textures, lightweight daily sun care, and gentle barrier-supporting moisturisers suited for birthday and bestie boxes.',
    image: IMG_BRAND_DOTKEY,
    surfaceHex: '#FBF1F1',
    accentHex: '#A65B64',
    borderHex: '#EAD3D5',
    signatureFocus: 'Sunscreen · Barrier Care · Dewy Gels',
    indiaAvailabilityNote: 'Indian beauty brand available nationwide',
    officialDomain: 'dotandkey.com',
  },
  {
    slug: 'mamaearth',
    name: 'Mamaearth',
    monogram: 'ME',
    tagline: 'Botanical care inspired by Indian rituals',
    shortDescription: 'Everyday Ubtan cleansers, Vitamin C body lotions, rose lip balms, and gentle hair care favourites.',
    editorialDescription:
      'Rooted in familiar Indian ingredients like turmeric, saffron, rosemary, and rose, these Mamaearth staples make warm, approachable gift boxes for festivals, family occasions, and everyday pampering.',
    image: IMG_BRAND_MAMAEARTH,
    surfaceHex: '#F5F2EA',
    accentHex: '#6F5D3F',
    borderHex: '#E3DBC9',
    signatureFocus: 'Ubtan · Vitamin C · Hair & Lip Care',
    indiaAvailabilityNote: 'Indian beauty & personal care brand available nationwide',
    officialDomain: 'mamaearth.in',
  },
  {
    slug: 'minimalist',
    name: 'Minimalist',
    monogram: 'MN',
    tagline: 'Simple, transparent everyday essentials',
    shortDescription: 'Mild hydrating cleansers, Vitamin B5 oil-free moisturisers, broad-spectrum SPF 50, and hyaluronic care.',
    editorialDescription:
      'Clean, fragrance-free everyday formulas designed for calm, fuss-free routines. We pair only gentle hydrating basics together—never conflicting strong exfoliating acids—so your gift feels safe and thoughtful.',
    image: IMG_BRAND_MINIMALIST,
    surfaceHex: '#F4F3F1',
    accentHex: '#3A3632',
    borderHex: '#DEDAD4',
    signatureFocus: 'Gentle Cleansers · Hydration · SPF 50',
    indiaAvailabilityNote: 'Indian science-led brand available nationwide',
    officialDomain: 'beminimalist.co',
  },
  {
    slug: 'laneige',
    name: 'Laneige',
    monogram: 'LN',
    tagline: 'Plush K-beauty lip & moisture treats',
    shortDescription: 'Iconic Berry Lip Sleeping Masks, glossy daytime lip balms, and travel-sized Water Bank cream.',
    editorialDescription:
      'Officially available in India, Laneige brings a soft touch of K-beauty luxury to milestone birthdays, anniversary surprises, and curated blush gift boxes—centered on plush overnight lip and moisture care.',
    image: IMG_BRAND_LANEIGE,
    surfaceHex: '#F7F1F4',
    accentHex: '#8E5A6C',
    borderHex: '#E8D6DF',
    signatureFocus: 'Lip Sleeping Masks · Glossy Balms · Water Bank',
    indiaAvailabilityNote: 'Officially distributed in India via authorised beauty retailers',
    officialDomain: 'laneige.com/in',
  },
  {
    slug: 'plum',
    name: 'Plum',
    monogram: 'PL',
    tagline: 'Sweet fragrances & joyful body care',
    shortDescription: 'BodyLovin’ vanilla and tropical body mists, silky body lotions, gentle green tea cleansers, and EDPs.',
    editorialDescription:
      'A favourite for fragrant gifting across India, Plum blends warm vanilla, caramel, and breezy tropical mists with everyday cleansers and nourishing body care designed to delight from first unboxing.',
    image: IMG_BRAND_PLUM,
    surfaceHex: '#F9F2F0',
    accentHex: '#7A4E59',
    borderHex: '#E7D5CF',
    signatureFocus: 'Body Mists · Perfumes · Body Lotions',
    indiaAvailabilityNote: 'Indian vegan beauty brand available nationwide',
    officialDomain: 'plumgoodness.com',
  },
  {
    slug: 'mcaffeine',
    name: 'mCaffeine',
    monogram: 'MC',
    tagline: 'Energising coffee bath & body rituals',
    shortDescription: 'Signature coffee body scrubs, cocoa body wash, whipped body butter, perfume lotion, and berry lip balm.',
    editorialDescription:
      'Crafted in India for coffee lovers and slow Sunday resets, these rich espresso-scented bath and body essentials turn a simple shower into a warm gifting ritual.',
    image: IMG_BRAND_MCAFFEINE,
    surfaceHex: '#F4EFEA',
    accentHex: '#5B3D2C',
    borderHex: '#E1D4C8',
    signatureFocus: 'Coffee Scrubs · Body Wash · Body Butter',
    indiaAvailabilityNote: 'Indian personal care brand available nationwide',
    officialDomain: 'mcaffeine.com',
  },
];

export interface SkincareVariantOption {
  id: string;
  label: string;
  size: string;
  /** Indicative Indian MRP verified against Indian retail listings (verify batch MRP before dispatch) */
  samplePriceINR: number;
  /** Optional individual authorised packshot photo URL or local file path for this exact variant */
  image?: string;
}

export interface SkincareProductItem {
  id: string;
  brand: ApprovedSkincareBrand;
  name: string;
  type:
    | 'Body Lotion'
    | 'Moisturiser'
    | 'Lip Care'
    | 'Face Wash'
    | 'Sunscreen'
    | 'Body Mist'
    | 'Body Scrub'
    | 'Body Wash'
    | 'Gentle Serum'
    | 'Hair Care'
    | 'Eau de Parfum'
    | 'Body Butter';
  packFormat: SkincarePackFormat;
  size: string;
  /** Default indicative Indian MRP (INR) verified against current Indian retailer listings */
  samplePriceINR: number;
  note: string;
  description: string;
  /** Optional individual authorised packshot photo URL or local file path. Leave undefined to show clearly labelled placeholder. */
  image?: string;
  toneHex: string;
  variants: SkincareVariantOption[];
}

/**
 * Catalogue of 36 genuine, gift-friendly products from the 7 approved brands available in India.
 * Product names, pack formats, sizes, variants, and indicative Indian MRPs were verified against
 * live official brand storefronts (nivea.in, dotandkey.com, mamaearth.in, beminimalist.co,
 * laneige.com, plumgoodness.com, mcaffeine.com). Every product and distinct variant displays its
 * own authentic official front-facing product photograph stored locally under /public/assets/skincare/.
 */
export const INDIAN_SKINCARE_ITEMS: SkincareProductItem[] = [
  // ── NIVEA (5 products) ───────────────────────────────────────────────
  {
    id: 'sk-nivea-soft',
    brand: 'NIVEA',
    name: 'Soft Light Moisturising Cream',
    type: 'Moisturiser',
    packFormat: 'Jar',
    size: '100 ml',
    samplePriceINR: 220,
    note: 'Everyday light hydration for face, hands & body.',
    description:
      'A quick-absorbing everyday moisturiser enriched with vitamin E and jojoba oil. Leaves skin feeling soft and refreshed without heaviness—suited for Indian weather year-round.',
    image: '/assets/skincare/nivea-soft.png',
    toneHex: '#DCE5F0',
    variants: [
      { id: '100ml', label: '100 ml Jar', size: '100 ml', samplePriceINR: 220, image: '/assets/skincare/nivea-soft.png' },
      { id: '200ml', label: '200 ml Jar', size: '200 ml', samplePriceINR: 329, image: '/assets/skincare/nivea-soft.png' },
      { id: '300ml', label: '300 ml Value Jar', size: '300 ml', samplePriceINR: 525, image: '/assets/skincare/nivea-soft.png' },
    ],
  },
  {
    id: 'sk-nivea-lotion',
    brand: 'NIVEA',
    name: 'Nourishing Body Milk',
    type: 'Body Lotion',
    packFormat: 'Pump Bottle',
    size: '200 ml',
    samplePriceINR: 265,
    note: 'Classic almond-oil body milk suited for Indian seasons.',
    description:
      'Rich daily body milk blended with almond oil for lasting softness. Ideal for dry evenings, winter hampers, and comforting care boxes.',
    image: '/assets/skincare/nivea-body-milk.png',
    toneHex: '#2C5282',
    variants: [
      { id: '200ml', label: '200 ml Bottle', size: '200 ml', samplePriceINR: 265, image: '/assets/skincare/nivea-body-milk.png' },
      { id: '400ml', label: '400 ml Pump Bottle', size: '400 ml', samplePriceINR: 450, image: '/assets/skincare/nivea-body-milk.png' },
    ],
  },
  {
    id: 'sk-nivea-lip-cherry',
    brand: 'NIVEA',
    name: 'Cherry Shine Lip Balm',
    type: 'Lip Care',
    packFormat: 'Lip Stick',
    size: '4.8 g',
    samplePriceINR: 260,
    note: 'Soft tinted moisturising lip balm.',
    description:
      'Delicate cherry-tinted lip balm with a light glossy sheen and gentle everyday moisture—a cheerful pocket staple for birthday and bestie hampers.',
    image: '/assets/skincare/nivea-lip-cherry.png',
    toneHex: '#C53030',
    variants: [
      { id: 'cherry-4.8g', label: 'Cherry Shine · 4.8 g', size: '4.8 g', samplePriceINR: 260, image: '/assets/skincare/nivea-lip-cherry.png' },
      { id: 'strawberry-4.8g', label: 'Strawberry Shine · 4.8 g', size: '4.8 g', samplePriceINR: 260, image: '/assets/skincare/nivea-lip-strawberry.png' },
    ],
  },
  {
    id: 'sk-nivea-lip-original',
    brand: 'NIVEA',
    name: 'Original Care Lip Balm',
    type: 'Lip Care',
    packFormat: 'Lip Stick',
    size: '4.8 g',
    samplePriceINR: 175,
    note: 'Unscented everyday lip care staple.',
    description:
      'Classic smooth lip balm formulated with shea butter and natural oils for simple, unfragranced daily care suited for anyone.',
    image: '/assets/skincare/nivea-lip-original.png',
    toneHex: '#2B6CB0',
    variants: [
      { id: '4.8g', label: 'Single Stick · 4.8 g', size: '4.8 g', samplePriceINR: 175, image: '/assets/skincare/nivea-lip-original.png' },
    ],
  },
  {
    id: 'sk-nivea-fresh-wash',
    brand: 'NIVEA',
    name: 'Milk Delights Face Wash (Moisturizing Honey)',
    type: 'Face Wash',
    packFormat: 'Bottle',
    size: '100 ml',
    samplePriceINR: 230,
    note: 'Gentle milky everyday cleanser for dry skin.',
    description:
      'Soft milk-based face wash with honey that cleanses gently while keeping skin comfortable and supple after rinsing.',
    image: '/assets/skincare/nivea-milk-honey.png',
    toneHex: '#D69E2E',
    variants: [
      { id: 'honey-100ml', label: 'Honey · 100 ml', size: '100 ml', samplePriceINR: 230, image: '/assets/skincare/nivea-milk-honey.png' },
      { id: 'rose-100ml', label: 'Rose · 100 ml', size: '100 ml', samplePriceINR: 230, image: '/assets/skincare/nivea-milk-rose.png' },
    ],
  },

  // ── Dot & Key (6 products) ───────────────────────────────────────────
  {
    id: 'sk-dotkey-sunscreen',
    brand: 'Dot & Key',
    name: 'Vitamin C + E Super Bright Sunscreen SPF 50+ PA++++',
    type: 'Sunscreen',
    packFormat: 'Bottle',
    size: '50 ml',
    samplePriceINR: 445,
    note: 'Lightweight fluid sunscreen for daily Indian sun exposure.',
    description:
      'Fast-absorbing SPF 50+ PA++++ daily sunscreen crafted with vitamin C and E for comfortable, non-greasy wear under Indian sunlight.',
    image: '/assets/skincare/dotkey-vitc-sunscreen.jpg',
    toneHex: '#ECC94B',
    variants: [
      { id: '50ml', label: '50 ml Bottle', size: '50 ml', samplePriceINR: 445, image: '/assets/skincare/dotkey-vitc-sunscreen.jpg' },
      { id: '80ml', label: '80 ml Bottle', size: '80 ml', samplePriceINR: 595, image: '/assets/skincare/dotkey-vitc-sunscreen.jpg' },
    ],
  },
  {
    id: 'sk-dotkey-barrier-moist',
    brand: 'Dot & Key',
    name: 'Ceramides & Hyaluronic Barrier Repair Moisturizer',
    type: 'Moisturiser',
    packFormat: 'Tube',
    size: '100 g',
    samplePriceINR: 395,
    note: 'Gentle fragrance-free daily moisturiser.',
    description:
      'Comforting everyday moisturiser blending ceramides and hyaluronic acid to support soft, balanced daily hydration without added fragrance.',
    image: '/assets/skincare/dotkey-barrier-cream.jpg',
    toneHex: '#90CDF4',
    variants: [
      { id: '100g', label: '100 g Tube', size: '100 g', samplePriceINR: 395, image: '/assets/skincare/dotkey-barrier-cream.jpg' },
      { id: '175g', label: '175 g Tube', size: '175 g', samplePriceINR: 599, image: '/assets/skincare/dotkey-barrier-cream.jpg' },
    ],
  },
  {
    id: 'sk-dotkey-strawberry-moist',
    brand: 'Dot & Key',
    name: 'Strawberry Dew Brightening Moisturizer (Niacinamide & Peptides)',
    type: 'Moisturiser',
    packFormat: 'Tube',
    size: '80 g',
    samplePriceINR: 399,
    note: 'Soft blush gel cream suited for humid weather.',
    description:
      'A dewy, cushiony blush-toned gel moisturiser designed to feel airy and hydrating during warm Indian days.',
    image: '/assets/skincare/dotkey-strawberry-moist.jpg',
    toneHex: '#FBB6CE',
    variants: [
      { id: '80g', label: '80 g Tube', size: '80 g', samplePriceINR: 399, image: '/assets/skincare/dotkey-strawberry-moist.jpg' },
    ],
  },
  {
    id: 'sk-dotkey-strawberry-tinted-spf',
    brand: 'Dot & Key',
    name: 'Strawberry Dew Tinted Sunscreen SPF 50+ PA++++',
    type: 'Sunscreen',
    packFormat: 'Tube',
    size: '50 ml',
    samplePriceINR: 549,
    note: 'Sheer tinted everyday sunscreen with soft dewy finish.',
    description:
      'Lightweight SPF 50+ PA++++ tinted sunscreen in a soft universal sheen (00 Peony) that blends smoothly for effortless daily sun care.',
    image: '/assets/skincare/dotkey-strawberry-tinted-spf.jpg',
    toneHex: '#F4A6B8',
    variants: [
      { id: 'peony-50ml', label: '00 Peony · 50 ml', size: '50 ml', samplePriceINR: 549, image: '/assets/skincare/dotkey-strawberry-tinted-spf.jpg' },
    ],
  },
  {
    id: 'sk-dotkey-lip-balm',
    brand: 'Dot & Key',
    name: 'Meltie Lip Balm SPF 50 PA+++',
    type: 'Lip Care',
    packFormat: 'Lip Tube',
    size: '4 g',
    samplePriceINR: 249,
    note: 'Hydrating everyday lip balm with SPF 50 sun protection.',
    description:
      'Smooth tinted lip balm with SPF 50 PA+++ protection that glides on effortlessly for soft daytime shine.',
    image: '/assets/skincare/dotkey-meltie-cocoa.jpg',
    toneHex: '#ED64A6',
    variants: [
      { id: 'cocoa-4g', label: 'Cocoa Crème · 4 g', size: '4 g', samplePriceINR: 249, image: '/assets/skincare/dotkey-meltie-cocoa.jpg' },
      { id: 'berry-4g', label: 'Berry Crumble · 4 g', size: '4 g', samplePriceINR: 249, image: '/assets/skincare/dotkey-meltie-berry.jpg' },
      { id: 'strawberry-4g', label: 'Strawberry Glaze · 4 g', size: '4 g', samplePriceINR: 249, image: '/assets/skincare/dotkey-meltie-strawberry.jpg' },
    ],
  },
  {
    id: 'sk-dotkey-watermelon-fw',
    brand: 'Dot & Key',
    name: 'Watermelon Cooling Gel Face Wash',
    type: 'Face Wash',
    packFormat: 'Tube',
    size: '100 ml',
    samplePriceINR: 249,
    note: 'Fresh sulphate-free gentle gel cleanser.',
    description:
      'Refreshing pink gel face wash that lifts everyday dust and excess oil gently while leaving a cool, clean finish.',
    image: '/assets/skincare/dotkey-watermelon-fw.jpg',
    toneHex: '#FC8181',
    variants: [
      { id: '100ml', label: '100 ml Tube', size: '100 ml', samplePriceINR: 249, image: '/assets/skincare/dotkey-watermelon-fw.jpg' },
      { id: '175ml', label: '175 ml Tube', size: '175 ml', samplePriceINR: 375, image: '/assets/skincare/dotkey-watermelon-fw.jpg' },
    ],
  },

  // ── Mamaearth (5 products) ───────────────────────────────────────────
  {
    id: 'sk-mama-ubtan-fw',
    brand: 'Mamaearth',
    name: 'Ubtan Natural Glow Face Wash',
    type: 'Face Wash',
    packFormat: 'Tube',
    size: '100 ml',
    samplePriceINR: 285,
    note: 'Gentle turmeric & saffron everyday cleanser.',
    description:
      'Inspired by classic Indian ubtan rituals, this gentle daily face wash combines turmeric and saffron for a fresh, clean morning routine.',
    image: '/assets/skincare/mamaearth-ubtan-fw-100.jpg',
    toneHex: '#D69E2E',
    variants: [
      { id: '100ml', label: '100 ml Tube', size: '100 ml', samplePriceINR: 285, image: '/assets/skincare/mamaearth-ubtan-fw-100.jpg' },
      { id: '150ml', label: '150 ml Tube', size: '150 ml', samplePriceINR: 449, image: '/assets/skincare/mamaearth-ubtan-fw-150.jpg' },
    ],
  },
  {
    id: 'sk-mama-body-lotion',
    brand: 'Mamaearth',
    name: 'Vitamin C Daily Glow Body Lotion',
    type: 'Body Lotion',
    packFormat: 'Pump Bottle',
    size: '200 ml',
    samplePriceINR: 299,
    note: 'Non-sticky daily body lotion.',
    description:
      'Light, fast-absorbing body lotion crafted with vitamin C and honey for soft everyday skin without stickiness.',
    image: '/assets/skincare/mamaearth-vitc-lotion-200.jpg',
    toneHex: '#F6AD55',
    variants: [
      { id: '200ml', label: '200 ml Bottle', size: '200 ml', samplePriceINR: 299, image: '/assets/skincare/mamaearth-vitc-lotion-200.jpg' },
      { id: '400ml', label: '400 ml Pump Bottle', size: '400 ml', samplePriceINR: 549, image: '/assets/skincare/mamaearth-vitc-lotion-400.jpg' },
    ],
  },
  {
    id: 'sk-mama-lip-balm',
    brand: 'Mamaearth',
    name: 'Rose Tinted 100% Natural Lip Balm',
    type: 'Lip Care',
    packFormat: 'Lip Stick',
    size: '2 g',
    samplePriceINR: 299,
    note: 'Soft rose everyday lip balm.',
    description:
      'Nourishing rose-oil and castor-oil lip balm with a subtle natural rosy tint for soft, everyday comfort.',
    image: '/assets/skincare/mamaearth-lip-rose.jpg',
    toneHex: '#D53F8C',
    variants: [
      { id: 'rose-2g', label: 'Rose · 2 g', size: '2 g', samplePriceINR: 299, image: '/assets/skincare/mamaearth-lip-rose.jpg' },
      { id: 'cherry-2g', label: 'Cherry · 2 g', size: '2 g', samplePriceINR: 299, image: '/assets/skincare/mamaearth-lip-cherry.jpg' },
    ],
  },
  {
    id: 'sk-mama-hair-oil',
    brand: 'Mamaearth',
    name: 'Rosemary Hair Growth Oil',
    type: 'Hair Care',
    packFormat: 'Bottle',
    size: '150 ml',
    samplePriceINR: 419,
    note: 'Botanical rosemary & methi dana hair oil.',
    description:
      'Lightweight everyday botanical hair oil combining rosemary and methi dana, packaged neatly with a comb applicator for hair-and-skin care gift hampers.',
    image: '/assets/skincare/mamaearth-rosemary-oil.png',
    toneHex: '#48BB78',
    variants: [
      { id: '150ml', label: '150 ml Bottle', size: '150 ml', samplePriceINR: 419, image: '/assets/skincare/mamaearth-rosemary-oil.png' },
    ],
  },
  {
    id: 'sk-mama-ubtan-lotion',
    brand: 'Mamaearth',
    name: 'Ubtan Nourishing Cold Cream',
    type: 'Moisturiser',
    packFormat: 'Jar',
    size: '200 g',
    samplePriceINR: 349,
    note: 'Turmeric & saffron comforting winter cream.',
    description:
      'A cozy everyday cream blending turmeric, saffron, and almond oil—lovely for festive and winter self-care hampers.',
    image: '/assets/skincare/mamaearth-ubtan-cold-cream-200.jpg',
    toneHex: '#ECC94B',
    variants: [
      { id: '100g', label: '100 g Jar', size: '100 g', samplePriceINR: 199, image: '/assets/skincare/mamaearth-ubtan-cold-cream-100.jpg' },
      { id: '200g', label: '200 g Jar', size: '200 g', samplePriceINR: 349, image: '/assets/skincare/mamaearth-ubtan-cold-cream-200.jpg' },
    ],
  },

  // ── Minimalist (5 products) ──────────────────────────────────────────
  {
    id: 'sk-min-cleanser',
    brand: 'Minimalist',
    name: 'Aquaporin Booster 05% Cleanser',
    type: 'Face Wash',
    packFormat: 'Bottle',
    size: '100 ml',
    samplePriceINR: 299,
    note: 'Mild hydrating daily face cleanser.',
    description:
      'Gentle, non-stripping daily cleanser designed to wash away impurities while leaving skin calm and comfortably hydrated.',
    image: '/assets/skincare/minimalist-aquaporin.png',
    toneHex: '#CBD5E0',
    variants: [
      { id: '100ml', label: '100 ml Bottle', size: '100 ml', samplePriceINR: 299, image: '/assets/skincare/minimalist-aquaporin.png' },
    ],
  },
  {
    id: 'sk-min-b5-moist',
    brand: 'Minimalist',
    name: 'Vitamin B5 10% Moisturizer',
    type: 'Moisturiser',
    packFormat: 'Tube',
    size: '50 g',
    samplePriceINR: 349,
    note: 'Lightweight everyday gel moisturiser.',
    description:
      'Fragrance-free oil-free daily gel cream crafted with Vitamin B5 and hyaluronic acid—easy to gift across skin preferences.',
    image: '/assets/skincare/minimalist-b5-50g.png',
    toneHex: '#A0AEC0',
    variants: [
      { id: '30g', label: '30 g Tube', size: '30 g', samplePriceINR: 199, image: '/assets/skincare/minimalist-b5-30g.jpg' },
      { id: '50g', label: '50 g Tube', size: '50 g', samplePriceINR: 349, image: '/assets/skincare/minimalist-b5-50g.png' },
      { id: '100g', label: '100 g Tube', size: '100 g', samplePriceINR: 599, image: '/assets/skincare/minimalist-b5-50g.png' },
    ],
  },
  {
    id: 'sk-min-sunscreen',
    brand: 'Minimalist',
    name: 'Multi-Vitamin SPF 50 Sunscreen',
    type: 'Sunscreen',
    packFormat: 'Tube',
    size: '50 g',
    samplePriceINR: 399,
    note: 'No-white-cast everyday broad-spectrum sunscreen.',
    description:
      'Broad-spectrum SPF 50 sunscreen fortified with vitamins A, B3, B5, E & F for smooth, comfortable everyday wear.',
    image: '/assets/skincare/minimalist-spf50.jpg',
    toneHex: '#4A5568',
    variants: [
      { id: '30g', label: '30 g Tube', size: '30 g', samplePriceINR: 249, image: '/assets/skincare/minimalist-spf50.jpg' },
      { id: '50g', label: '50 g Tube', size: '50 g', samplePriceINR: 399, image: '/assets/skincare/minimalist-spf50.jpg' },
      { id: '100g', label: '100 g Tube', size: '100 g', samplePriceINR: 699, image: '/assets/skincare/minimalist-spf50.jpg' },
    ],
  },
  {
    id: 'sk-min-hyaluronic',
    brand: 'Minimalist',
    name: 'Hyaluronic + PGA 02% Face Serum',
    type: 'Gentle Serum',
    packFormat: 'Dropper Bottle',
    size: '30 ml',
    samplePriceINR: 599,
    note: 'Simple hydration serum that layers gently with moisturisers.',
    description:
      'A purely hydration-focused daily serum pairing multi-weight hyaluronic acid and polyglutamic acid—free from harsh exfoliants.',
    image: '/assets/skincare/minimalist-hyaluronic.png',
    toneHex: '#2D3748',
    variants: [
      { id: '30ml', label: '30 ml Dropper Bottle', size: '30 ml', samplePriceINR: 599, image: '/assets/skincare/minimalist-hyaluronic.png' },
      { id: '10ml', label: '10 ml Mini Bottle', size: '10 ml', samplePriceINR: 249, image: '/assets/skincare/minimalist-hyaluronic.png' },
    ],
  },
  {
    id: 'sk-min-lip-balm',
    brand: 'Minimalist',
    name: 'Lip Balm SPF 30',
    type: 'Lip Care',
    packFormat: 'Jar',
    size: '8 g',
    samplePriceINR: 299,
    note: 'Fragrance-free everyday lip hydration with SPF 30.',
    description:
      'Clean, cushiony daily lip balm in a frosted glass jar offering comfortable sun protection without heavy scent or tint.',
    image: '/assets/skincare/minimalist-lip-spf30.jpg',
    toneHex: '#718096',
    variants: [
      { id: '8g', label: '8 g Jar', size: '8 g', samplePriceINR: 299, image: '/assets/skincare/minimalist-lip-spf30.jpg' },
    ],
  },

  // ── Laneige (5 products) ─────────────────────────────────────────────
  {
    id: 'sk-laneige-lip-mask',
    brand: 'Laneige',
    name: 'Lip Sleeping Mask',
    type: 'Lip Care',
    packFormat: 'Mini Jar',
    size: '8 g',
    samplePriceINR: 600,
    note: 'Overnight hydration lip mask.',
    description:
      'Beloved Korean leave-on lip mask that cocoons lips in moisture overnight, leaving them soft and plush by morning.',
    image: '/assets/skincare/laneige-lsm-berry.jpg',
    toneHex: '#E57A93',
    variants: [
      { id: 'berry-8g', label: 'Berry · 8 g Mini', size: '8 g', samplePriceINR: 600, image: '/assets/skincare/laneige-lsm-berry.jpg' },
      { id: 'sweet-candy-8g', label: 'Sweet Candy · 8 g Mini', size: '8 g', samplePriceINR: 600, image: '/assets/skincare/laneige-lsm-sweetcandy.jpg' },
      { id: 'berry-20g', label: 'Berry · 20 g Full Size', size: '20 g', samplePriceINR: 1420, image: '/assets/skincare/laneige-lsm-berry.jpg' },
    ],
  },
  {
    id: 'sk-laneige-glowy-balm',
    brand: 'Laneige',
    name: 'Lip Glowy Balm',
    type: 'Lip Care',
    packFormat: 'Lip Tube',
    size: '10 g',
    samplePriceINR: 750,
    note: 'Pocket-sized glossy daytime lip balm.',
    description:
      'Lightweight, glossy daytime lip balm infused with murumuru and shea butter—effortlessly giftable in blush and pastel hampers.',
    image: '/assets/skincare/laneige-lgb-berry.jpg',
    toneHex: '#F29BB0',
    variants: [
      { id: 'berry-10g', label: 'Berry · 10 g', size: '10 g', samplePriceINR: 750, image: '/assets/skincare/laneige-lgb-berry.jpg' },
      { id: 'peach-10g', label: 'Peach · 10 g', size: '10 g', samplePriceINR: 750, image: '/assets/skincare/laneige-lgb-peach.jpg' },
      { id: 'gummy-bear-10g', label: 'Gummy Bear · 10 g', size: '10 g', samplePriceINR: 750, image: '/assets/skincare/laneige-lgb-gummybear.jpg' },
    ],
  },
  {
    id: 'sk-laneige-water-bank',
    brand: 'Laneige',
    name: 'Water Bank Blue Hyaluronic Cream',
    type: 'Moisturiser',
    packFormat: 'Mini Jar',
    size: '20 ml',
    samplePriceINR: 1680,
    note: 'Plush barrier-comforting hydration cream.',
    description:
      'Smooth, cloud-like moisture cream designed to cushion dry skin with lasting hydration.',
    image: '/assets/skincare/laneige-water-bank-20ml.png',
    toneHex: '#63B3ED',
    variants: [
      { id: '20ml', label: '20 ml Mini Jar', size: '20 ml', samplePriceINR: 1680, image: '/assets/skincare/laneige-water-bank-20ml.png' },
    ],
  },
  {
    id: 'sk-laneige-cream-skin',
    brand: 'Laneige',
    name: 'Cream Skin Cerapeptide Refiner',
    type: 'Gentle Serum',
    packFormat: 'Bottle',
    size: '50 ml',
    samplePriceINR: 900,
    note: 'Milky hydrating toner-moisturiser hybrid.',
    description:
      'A silky milky hydration step that softens skin right after cleansing—lightweight enough for gifting across climates.',
    image: '/assets/skincare/laneige-cream-skin-50ml.jpg',
    toneHex: '#E2E8F0',
    variants: [
      { id: '50ml', label: '50 ml Bottle', size: '50 ml', samplePriceINR: 900, image: '/assets/skincare/laneige-cream-skin-50ml.jpg' },
    ],
  },
  {
    id: 'sk-laneige-sleeping-mask',
    brand: 'Laneige',
    name: 'Water Sleeping Mask',
    type: 'Moisturiser',
    packFormat: 'Mini Jar',
    size: '25 ml',
    samplePriceINR: 850,
    note: 'Cooling overnight gel mask.',
    description:
      'Refreshing overnight moisture gel mask designed for a calm Sunday reset and rested morning feel.',
    image: '/assets/skincare/laneige-water-sleeping-mask.jpg',
    toneHex: '#4299E1',
    variants: [
      { id: '25ml', label: '25 ml Travel Jar', size: '25 ml', samplePriceINR: 850, image: '/assets/skincare/laneige-water-sleeping-mask.jpg' },
      { id: '70ml', label: '70 ml Full Jar', size: '70 ml', samplePriceINR: 2750, image: '/assets/skincare/laneige-water-sleeping-mask.jpg' },
    ],
  },

  // ── Plum (5 products) ────────────────────────────────────────────────
  {
    id: 'sk-plum-mist-hawaiian',
    brand: 'Plum',
    name: 'BodyLovin’ Hawaiian Rumba Body Mist',
    type: 'Body Mist',
    packFormat: 'Mist Bottle',
    size: '150 ml',
    samplePriceINR: 595,
    note: 'Fresh tropical everyday body mist.',
    description:
      'Breezy floral-fruity fragrance mist evoking sunny coastal escapes—an instant favourite in celebratory Indian hampers.',
    image: '/assets/skincare/plum-hawaiian-rumba.webp',
    toneHex: '#B794F4',
    variants: [
      { id: '100ml', label: '100 ml Mist Bottle', size: '100 ml', samplePriceINR: 395, image: '/assets/skincare/plum-hawaiian-rumba.webp' },
      { id: '150ml', label: '150 ml Mist Bottle', size: '150 ml', samplePriceINR: 595, image: '/assets/skincare/plum-hawaiian-rumba.webp' },
    ],
  },
  {
    id: 'sk-plum-mist-vanilla',
    brand: 'Plum',
    name: 'BodyLovin’ Vanilla Vibes Body Mist',
    type: 'Body Mist',
    packFormat: 'Mist Bottle',
    size: '150 ml',
    samplePriceINR: 595,
    note: 'Warm cozy vanilla everyday fragrance mist.',
    description:
      'Comforting warm vanilla fragrance mist suited for daily spritzing, sweater weather hampers, and soft blush gift boxes.',
    image: '/assets/skincare/plum-vanilla-vibes.webp',
    toneHex: '#D6BCFA',
    variants: [
      { id: '100ml', label: '100 ml Mist Bottle', size: '100 ml', samplePriceINR: 425, image: '/assets/skincare/plum-vanilla-vibes.webp' },
      { id: '150ml', label: '150 ml Mist Bottle', size: '150 ml', samplePriceINR: 595, image: '/assets/skincare/plum-vanilla-vibes.webp' },
    ],
  },
  {
    id: 'sk-plum-edp-vanilla',
    brand: 'Plum',
    name: 'BodyLovin’ Vanilla Caramello EDP',
    type: 'Eau de Parfum',
    packFormat: 'Glass Spray',
    size: '50 ml',
    samplePriceINR: 899,
    note: 'Warm caramel-vanilla eau de parfum.',
    description:
      'A rich, sweet gourmand parfum blending creamy caramel and vanilla notes in a sculpted glass bottle or travel spray.',
    image: '/assets/skincare/plum-vanilla-caramello-edp.jpg',
    toneHex: '#D69E2E',
    variants: [
      { id: '15ml', label: '15 ml Travel Spray', size: '15 ml', samplePriceINR: 375, image: '/assets/skincare/plum-vanilla-caramello-edp.jpg' },
      { id: '50ml', label: '50 ml Glass Bottle', size: '50 ml', samplePriceINR: 899, image: '/assets/skincare/plum-vanilla-caramello-edp.jpg' },
    ],
  },
  {
    id: 'sk-plum-lotion-vanilla',
    brand: 'Plum',
    name: 'BodyLovin’ Vanilla Caramello Body Lotion',
    type: 'Body Lotion',
    packFormat: 'Pump Bottle',
    size: '400 ml',
    samplePriceINR: 550,
    note: 'Smooth everyday sweet vanilla body lotion.',
    description:
      'Silky body lotion lightly scented with warm vanilla caramel to layer seamlessly beneath fragrance mists.',
    image: '/assets/skincare/plum-vanilla-caramello-lotion.webp',
    toneHex: '#ECC94B',
    variants: [
      { id: '200ml', label: '200 ml Bottle', size: '200 ml', samplePriceINR: 325, image: '/assets/skincare/plum-vanilla-caramello-lotion.webp' },
      { id: '400ml', label: '400 ml Pump Bottle', size: '400 ml', samplePriceINR: 550, image: '/assets/skincare/plum-vanilla-caramello-lotion.webp' },
      { id: '600ml', label: '600 ml Value Pump', size: '600 ml', samplePriceINR: 849, image: '/assets/skincare/plum-vanilla-caramello-lotion.webp' },
    ],
  },
  {
    id: 'sk-plum-face-wash',
    brand: 'Plum',
    name: 'Green Tea Pore Cleansing Face Wash',
    type: 'Face Wash',
    packFormat: 'Tube',
    size: '100 ml',
    samplePriceINR: 285,
    note: 'Refreshing gel cleanser for everyday use.',
    description:
      'Gentle daily green tea gel cleanser suited for humid Indian climates and clean, everyday skincare edits.',
    image: '/assets/skincare/plum-green-tea-fw.webp',
    toneHex: '#68D391',
    variants: [
      { id: '50ml', label: '50 ml Tube', size: '50 ml', samplePriceINR: 199, image: '/assets/skincare/plum-green-tea-fw.webp' },
      { id: '100ml', label: '100 ml Tube', size: '100 ml', samplePriceINR: 285, image: '/assets/skincare/plum-green-tea-fw.webp' },
      { id: '150ml', label: '150 ml Tube', size: '150 ml', samplePriceINR: 380, image: '/assets/skincare/plum-green-tea-fw.webp' },
    ],
  },

  // ── mCaffeine (5 currently available products) ───────────────────────
  {
    id: 'sk-mcaf-scrub',
    brand: 'mCaffeine',
    name: 'Naked & Raw Coffee Body Scrub',
    type: 'Body Scrub',
    packFormat: 'Tub',
    size: '100 g',
    samplePriceINR: 449,
    note: 'Popular coffee exfoliating body scrub (body only).',
    description:
      'Aromatic Arabica coffee and coconut oil body scrub crafted to buff away dullness and leave skin feeling smooth and freshly scented.',
    image: '/assets/skincare/mcaffeine-coffee-scrub.jpg',
    toneHex: '#6F4E37',
    variants: [
      { id: '100g', label: '100 g Jar', size: '100 g', samplePriceINR: 449, image: '/assets/skincare/mcaffeine-coffee-scrub.jpg' },
    ],
  },
  {
    id: 'sk-mcaf-body-wash',
    brand: 'mCaffeine',
    name: 'Coffee Body Wash with Cocoa',
    type: 'Body Wash',
    packFormat: 'Pump Bottle',
    size: '200 ml',
    samplePriceINR: 279,
    note: 'Energising daily coffee-scented shower gel.',
    description:
      'Rich freshly brewed coffee-scented gel wash with cocoa that turns everyday showers into a warm, aromatic café-style reset.',
    image: '/assets/skincare/mcaffeine-coffee-body-wash.jpg',
    toneHex: '#8C6239',
    variants: [
      { id: '200ml', label: '200 ml Pump Bottle', size: '200 ml', samplePriceINR: 279, image: '/assets/skincare/mcaffeine-coffee-body-wash.jpg' },
    ],
  },
  {
    id: 'sk-mcaf-body-lotion',
    brand: 'mCaffeine',
    name: 'Sweet Escape Perfume Body Lotion',
    type: 'Body Lotion',
    packFormat: 'Pump Bottle',
    size: '300 ml',
    samplePriceINR: 499,
    note: 'Lightweight perfumed everyday body lotion.',
    description:
      'Silky everyday perfumed body lotion in a blush pump bottle—leaves skin soft and lightly scented after a warm shower.',
    image: '/assets/skincare/mcaffeine-sweet-escape-lotion.webp',
    toneHex: '#D99BA8',
    variants: [
      { id: '300ml', label: '300 ml Pump Bottle', size: '300 ml', samplePriceINR: 499, image: '/assets/skincare/mcaffeine-sweet-escape-lotion.webp' },
    ],
  },
  {
    id: 'sk-mcaf-body-butter',
    brand: 'mCaffeine',
    name: 'Naked & Rich Choco Body Butter',
    type: 'Body Butter',
    packFormat: 'Tub',
    size: '250 g',
    samplePriceINR: 645,
    note: 'Rich cocoa & coffee deep body butter.',
    description:
      'Whipped cocoa-butter cream with rich chocolate warmth—ideal for cozy winter gift hampers and weekend pampering.',
    image: '/assets/skincare/mcaffeine-choco-body-butter.jpg',
    toneHex: '#5C3A21',
    variants: [
      { id: '250g', label: '250 g Jar', size: '250 g', samplePriceINR: 645, image: '/assets/skincare/mcaffeine-choco-body-butter.jpg' },
    ],
  },
  {
    id: 'sk-mcaf-lip-balm',
    brand: 'mCaffeine',
    name: 'Lip Juice Tinted Lip Balm — Berry Blush',
    type: 'Lip Care',
    packFormat: 'Lip Tube',
    size: '10 g',
    samplePriceINR: 349,
    note: 'Smooth berry-tinted moisturising lip balm.',
    description:
      'Pocket-sized everyday berry-tinted lip balm for soft, glossy lips throughout the day.',
    image: '/assets/skincare/mcaffeine-lip-juice-berry.jpg',
    toneHex: '#A8425B',
    variants: [
      { id: 'berry-10g', label: 'Berry Blush · 10 g', size: '10 g', samplePriceINR: 349, image: '/assets/skincare/mcaffeine-lip-juice-berry.jpg' },
    ],
  },
];

export interface IndianSkincareHamper extends HamperProduct {
  brands: ApprovedSkincareBrand[];
  defaultItemIds: string[];
  packagingFeeINR: number;
  routineNote: string;
}

function sumHamperPrice(defaultItemIds: string[], packagingFeeINR: number): number {
  const itemsTotal = defaultItemIds.reduce((sum, id) => {
    const found = INDIAN_SKINCARE_ITEMS.find((i) => i.id === id);
    return sum + (found?.samplePriceINR ?? 0);
  }, 0);
  return itemsTotal + packagingFeeINR;
}

function buildIncludes(defaultItemIds: string[]): string[] {
  return defaultItemIds
    .map((id) => {
      const found = INDIAN_SKINCARE_ITEMS.find((i) => i.id === id);
      return found ? `${found.brand} ${found.name} (${found.size})` : null;
    })
    .filter((v): v is string => Boolean(v));
}

function makeHamper(
  base: Omit<IndianSkincareHamper, 'price' | 'priceINR' | 'includes' | 'image'> & { image?: string }
): IndianSkincareHamper {
  const total = sumHamperPrice(base.defaultItemIds, base.packagingFeeINR);
  const firstItemImage =
    INDIAN_SKINCARE_ITEMS.find((i) => i.id === base.defaultItemIds[0])?.image ?? '';
  return {
    ...base,
    image: base.image || firstItemImage,
    price: total,
    priceINR: total,
    includes: buildIncludes(base.defaultItemIds),
  };
}

/**
 * 8 Multi-Brand Curated Skincare Hampers (totals automatically computed from verified Indian MRPs + keepsake box fee)
 */
export const INDIAN_SKINCARE_HAMPERS: IndianSkincareHamper[] = [
  makeHamper({
    id: 'in-sk-glow-box',
    name: 'The Glow Box',
    subtitle: 'Dot & Key · Minimalist · Plum · Gentle daily hydration',
    description:
      'A gentle everyday gifting edit combining hydration-focused cleanser, moisturiser, broad-spectrum sunscreen, and a fresh body mist—with no conflicting strong actives.',
    category: 'Beauty and Skincare Hampers',
    occasions: ['Birthday', 'Diwali', 'Just Because', 'Thank You'],
    tag: 'Featured',
    popularity: 98,
    inStock: true,
    personalizable: true,
    styleCollection: 'minimalist',
    styleTags: ['Minimalist', 'Modern'],
    recipient: ['her', 'anyone'],
    hamperTheme: 'Self-Care Sundays',
    brands: ['Minimalist', 'Dot & Key', 'Plum'],
    defaultItemIds: [
      'sk-min-cleanser',
      'sk-dotkey-barrier-moist',
      'sk-dotkey-sunscreen',
      'sk-plum-mist-vanilla',
    ],
    packagingFeeINR: 99,
    routineNote: 'Simple cleanse → moisturise → sunscreen pairing suited for general gifting.',
  }),
  makeHamper({
    id: 'in-sk-starter-kit',
    name: 'The Skincare Starter Kit',
    subtitle: 'Minimalist · NIVEA · Clean everyday 4-step basics',
    description:
      'An approachable beginner gift box built around mild, everyday cleansing, hydration, daily sun care, and lip balm—great for first-time skincare gifters.',
    category: 'Beauty and Skincare Hampers',
    occasions: ['Birthday', 'Raksha Bandhan', 'Graduation', 'Just Because'],
    tag: 'Best Seller',
    popularity: 96,
    inStock: true,
    personalizable: true,
    styleCollection: 'minimalist',
    styleTags: ['Minimalist', 'Modern'],
    recipient: ['her', 'him', 'anyone'],
    hamperTheme: 'Self-Care Sundays',
    brands: ['Minimalist', 'NIVEA'],
    defaultItemIds: [
      'sk-min-cleanser',
      'sk-min-b5-moist',
      'sk-min-sunscreen',
      'sk-nivea-lip-original',
    ],
    packagingFeeINR: 99,
    routineNote: 'Gentle hydration & SPF essentials with zero harsh exfoliants.',
  }),
  makeHamper({
    id: 'in-sk-self-care-essentials',
    name: 'The Self-Care Essentials Box',
    subtitle: 'mCaffeine · NIVEA · Plum · Bath & body ritual',
    description:
      'Shower-to-sofa comfort curated with coffee body scrub, coffee shower gel, classic nourishing body milk, and a sweet everyday body mist.',
    category: 'Beauty and Skincare Hampers',
    occasions: ['Birthday', 'Diwali', 'Thank You', 'Just Because'],
    tag: 'Best Seller',
    popularity: 95,
    inStock: true,
    personalizable: true,
    styleCollection: 'modern-aesthetic',
    styleTags: ['Modern', 'Cute & Aesthetic'],
    recipient: ['her', 'anyone'],
    hamperTheme: 'Self-Care Sundays',
    brands: ['mCaffeine', 'NIVEA', 'Plum'],
    defaultItemIds: [
      'sk-mcaf-scrub',
      'sk-mcaf-body-wash',
      'sk-nivea-lotion',
      'sk-plum-mist-hawaiian',
    ],
    packagingFeeINR: 99,
    routineNote: 'Body care & fragrance pairing designed for relaxing weekends.',
  }),
  makeHamper({
    id: 'in-sk-hydration-box',
    name: 'The Hydration Box',
    subtitle: 'Laneige · Minimalist · Dot & Key · Soft moisture edit',
    description:
      'A comforting moisture-focused hamper pairing Laneige’s beloved Water Bank & Lip Sleeping Mask with Minimalist’s gentle hyaluronic serum and Dot & Key barrier cream.',
    category: 'Luxury Hampers',
    occasions: ['Birthday', 'Anniversary', 'Wedding', 'Eid'],
    tag: 'Featured',
    popularity: 97,
    inStock: true,
    personalizable: true,
    styleCollection: 'luxury',
    styleTags: ['Luxury', 'Minimalist'],
    recipient: ['her', 'anyone'],
    hamperTheme: 'Self-Care Sundays',
    brands: ['Laneige', 'Minimalist', 'Dot & Key'],
    defaultItemIds: [
      'sk-laneige-water-bank',
      'sk-laneige-lip-mask',
      'sk-min-hyaluronic',
      'sk-dotkey-barrier-moist',
    ],
    packagingFeeINR: 129,
    routineNote: 'Purely hydration-focused gentle layers with no strong exfoliating actives.',
  }),
  makeHamper({
    id: 'in-sk-pink-beauty-box',
    name: 'The Pink Beauty Box',
    subtitle: 'Laneige · Dot & Key · Plum · NIVEA · Blush aesthetic',
    description:
      'A soft pink curation blending berry lip care, blush strawberry gel cream, warm vanilla mist, and rosy lip balm inside a ribbon-tied ivory box.',
    category: 'Beauty and Skincare Hampers',
    occasions: ['Birthday', 'Valentine', 'Bhai Dooj', 'Raksha Bandhan'],
    tag: 'New Arrival',
    popularity: 96,
    inStock: true,
    personalizable: true,
    styleCollection: 'cute-coquette',
    styleTags: ['Cute & Aesthetic', 'Modern'],
    recipient: ['her'],
    hamperTheme: 'Self-Care Sundays',
    brands: ['Laneige', 'Dot & Key', 'Plum', 'NIVEA'],
    defaultItemIds: [
      'sk-laneige-glowy-balm',
      'sk-dotkey-strawberry-moist',
      'sk-plum-mist-vanilla',
      'sk-nivea-lip-cherry',
    ],
    packagingFeeINR: 129,
    routineNote: 'Light, sweet daytime lip, body mist & gel-cream gifting edit.',
  }),
  makeHamper({
    id: 'in-sk-sunday-reset',
    name: 'The Sunday Reset Box',
    subtitle: 'mCaffeine · Mamaearth · NIVEA · Slow weekend care',
    description:
      'Take a calm pause with warm coffee bath essentials, Vitamin C body lotion, and classic NIVEA moisture tucked cleanly inside a keepsake box.',
    category: 'Beauty and Skincare Hampers',
    occasions: ['Just Because', 'Birthday', 'Thank You', 'Holi'],
    tag: 'Best Seller',
    popularity: 93,
    inStock: true,
    personalizable: true,
    styleCollection: 'minimalist',
    styleTags: ['Minimalist', 'Modern'],
    recipient: ['her', 'him', 'anyone'],
    hamperTheme: 'Self-Care Sundays',
    brands: ['mCaffeine', 'Mamaearth', 'NIVEA'],
    defaultItemIds: [
      'sk-mcaf-scrub',
      'sk-mcaf-body-wash',
      'sk-mama-body-lotion',
      'sk-nivea-soft',
    ],
    packagingFeeINR: 99,
    routineNote: 'Body exfoliation & soft post-shower moisture (body care only).',
  }),
  makeHamper({
    id: 'in-sk-everyday-glow',
    name: 'The Everyday Glow Hamper',
    subtitle: 'Mamaearth · Dot & Key · NIVEA · Gentle daily edit',
    description:
      'A thoughtful everyday hamper featuring Ubtan face wash, hydrating lip care, light moisturiser, and gentle body milk—suited for college gifts, siblings, and casual birthdays.',
    category: 'Beauty and Skincare Hampers',
    occasions: ['Birthday', 'Raksha Bandhan', 'Bhai Dooj', 'Thank You'],
    tag: 'New Arrival',
    popularity: 92,
    inStock: true,
    personalizable: true,
    styleCollection: 'minimalist',
    styleTags: ['Minimalist', 'Cute & Aesthetic'],
    recipient: ['her', 'anyone'],
    hamperTheme: 'Self-Care Sundays',
    brands: ['Mamaearth', 'Dot & Key', 'NIVEA'],
    defaultItemIds: [
      'sk-mama-ubtan-fw',
      'sk-mama-lip-balm',
      'sk-dotkey-lip-balm',
      'sk-nivea-lotion',
    ],
    packagingFeeINR: 99,
    routineNote: 'Everyday gentle cleansing, lip & body essentials.',
  }),
  makeHamper({
    id: 'in-sk-pamper-yourself',
    name: 'The Pamper Yourself Box',
    subtitle: 'Laneige · Plum · mCaffeine · NIVEA · Full luxury treat',
    description:
      'An indulgent all-rounder combining Laneige’s Lip Sleeping Mask, sweet Plum Vanilla Caramello mist and lotion, mCaffeine coffee wash, and NIVEA Soft Cream.',
    category: 'Luxury Hampers',
    occasions: ['Birthday', 'Anniversary', 'Diwali', 'Wedding', 'Eid'],
    tag: 'Featured',
    popularity: 97,
    inStock: true,
    personalizable: true,
    styleCollection: 'luxury',
    styleTags: ['Luxury', 'Cute & Aesthetic'],
    recipient: ['her'],
    hamperTheme: 'Self-Care Sundays',
    brands: ['Laneige', 'Plum', 'mCaffeine', 'NIVEA'],
    defaultItemIds: [
      'sk-laneige-lip-mask',
      'sk-plum-mist-vanilla',
      'sk-plum-lotion-vanilla',
      'sk-mcaf-body-wash',
      'sk-nivea-soft',
    ],
    packagingFeeINR: 129,
    routineNote: 'Sweet body-care, fragrance & lip-hydration pamper suite.',
  }),
];

/**
 * 21 Single-Brand Curated Hamper Concepts (3 per brand).
 * Totals automatically reflect verified Indian retailer MRPs + keepsake box fee.
 * Clearly labelled as NAZRANA hamper concepts — NOT official brand gift sets.
 */
export const BRAND_CURATED_HAMPERS: IndianSkincareHamper[] = [
  // NIVEA (3)
  makeHamper({
    id: 'br-nivea-everyday-hydration',
    name: 'Everyday Hydration Box',
    subtitle: 'NIVEA concept · Daily soft moisture trio',
    description: 'Curated NAZRANA gift box pairing NIVEA Soft cream, classic Original Care lip balm, and gentle Milk Delights face wash.',
    category: 'Beauty and Skincare Hampers',
    occasions: ['Birthday', 'Just Because', 'Thank You'],
    popularity: 94,
    inStock: true,
    personalizable: true,
    styleCollection: 'minimalist',
    styleTags: ['Minimalist', 'Modern'],
    recipient: ['her', 'him', 'anyone'],
    hamperTheme: 'Self-Care Sundays',
    brands: ['NIVEA'],
    defaultItemIds: ['sk-nivea-soft', 'sk-nivea-lip-original', 'sk-nivea-fresh-wash'],
    packagingFeeINR: 99,
    routineNote: 'NAZRANA curated concept · Not an official brand gift set.',
  }),
  makeHamper({
    id: 'br-nivea-body-care',
    name: 'Body Care Essentials',
    subtitle: 'NIVEA concept · Nourishing body milk & cream',
    description: 'Classic everyday body hydration thoughtfully wrapped with almond-oil Body Milk and versatile Soft Cream.',
    category: 'Beauty and Skincare Hampers',
    occasions: ['Birthday', 'Diwali', 'Housewarming'],
    popularity: 90,
    inStock: true,
    personalizable: true,
    styleCollection: 'minimalist',
    styleTags: ['Minimalist'],
    recipient: ['her', 'him', 'anyone'],
    hamperTheme: 'Self-Care Sundays',
    brands: ['NIVEA'],
    defaultItemIds: ['sk-nivea-lotion', 'sk-nivea-soft'],
    packagingFeeINR: 99,
    routineNote: 'NAZRANA curated concept · Not an official brand gift set.',
  }),
  makeHamper({
    id: 'br-nivea-self-care',
    name: 'Self-Care Gift Box',
    subtitle: 'NIVEA concept · Complete gentle daily edit',
    description: 'All-season gentle care featuring creamy face wash, body milk, Soft Cream, and Cherry Shine lip balm.',
    category: 'Beauty and Skincare Hampers',
    occasions: ['Birthday', 'Raksha Bandhan', 'Just Because'],
    tag: 'Best Seller',
    popularity: 95,
    inStock: true,
    personalizable: true,
    styleCollection: 'minimalist',
    styleTags: ['Minimalist', 'Cute & Aesthetic'],
    recipient: ['her', 'anyone'],
    hamperTheme: 'Self-Care Sundays',
    brands: ['NIVEA'],
    defaultItemIds: ['sk-nivea-soft', 'sk-nivea-lotion', 'sk-nivea-lip-cherry', 'sk-nivea-fresh-wash'],
    packagingFeeINR: 99,
    routineNote: 'NAZRANA curated concept · Not an official brand gift set.',
  }),

  // Dot & Key (3)
  makeHamper({
    id: 'br-dotkey-glow-box',
    name: 'The Glow Box',
    subtitle: 'Dot & Key concept · Dewy cleanser, gel & SPF',
    description: 'A cheerful blush-and-sunshine hamper uniting Watermelon SuperGlow Face Wash, Strawberry Dew moisturiser, and Vitamin C+E sunscreen.',
    category: 'Beauty and Skincare Hampers',
    occasions: ['Birthday', 'Valentine', 'Just Because'],
    tag: 'Featured',
    popularity: 96,
    inStock: true,
    personalizable: true,
    styleCollection: 'cute-coquette',
    styleTags: ['Cute & Aesthetic', 'Modern'],
    recipient: ['her'],
    hamperTheme: 'Self-Care Sundays',
    brands: ['Dot & Key'],
    defaultItemIds: ['sk-dotkey-watermelon-fw', 'sk-dotkey-strawberry-moist', 'sk-dotkey-sunscreen'],
    packagingFeeINR: 99,
    routineNote: 'NAZRANA curated concept · Not an official brand gift set.',
  }),
  makeHamper({
    id: 'br-dotkey-hydration-hamper',
    name: 'The Hydration Hamper',
    subtitle: 'Dot & Key concept · Barrier cream & dew lip care',
    description: 'Gentle everyday moisture wrapped neatly with Ceramides Barrier Cream, Strawberry Dew gel cream, and Meltie Lip Balm SPF 50+.',
    category: 'Beauty and Skincare Hampers',
    occasions: ['Birthday', 'Thank You', 'Raksha Bandhan'],
    popularity: 92,
    inStock: true,
    personalizable: true,
    styleCollection: 'modern-aesthetic',
    styleTags: ['Cute & Aesthetic', 'Minimalist'],
    recipient: ['her', 'anyone'],
    hamperTheme: 'Self-Care Sundays',
    brands: ['Dot & Key'],
    defaultItemIds: ['sk-dotkey-barrier-moist', 'sk-dotkey-strawberry-moist', 'sk-dotkey-lip-balm'],
    packagingFeeINR: 99,
    routineNote: 'NAZRANA curated concept · Not an official brand gift set.',
  }),
  makeHamper({
    id: 'br-dotkey-sunscreen-essentials',
    name: 'The Sunscreen Essentials Box',
    subtitle: 'Dot & Key concept · Daytime SPF face & lip care',
    description: 'Built for sunny Indian commutes and weekend trips: lightweight SPF 50 fluid sunscreen, SPF 50+ lip balm, and cooling watermelon wash.',
    category: 'Beauty and Skincare Hampers',
    occasions: ['Birthday', 'Graduation', 'Just Because'],
    popularity: 91,
    inStock: true,
    personalizable: true,
    styleCollection: 'modern-aesthetic',
    styleTags: ['Modern', 'Minimalist'],
    recipient: ['her', 'him', 'anyone'],
    hamperTheme: 'Self-Care Sundays',
    brands: ['Dot & Key'],
    defaultItemIds: ['sk-dotkey-sunscreen', 'sk-dotkey-lip-balm', 'sk-dotkey-watermelon-fw'],
    packagingFeeINR: 99,
    routineNote: 'NAZRANA curated concept · Not an official brand gift set.',
  }),

  // Mamaearth (3)
  makeHamper({
    id: 'br-mama-natures-care',
    name: "Nature's Care Box",
    subtitle: 'Mamaearth concept · Ubtan & rose everyday trio',
    description: 'Warm botanical gifting with Ubtan face wash, comforting Ubtan cold cream, and soft rose-tinted lip balm.',
    category: 'Beauty and Skincare Hampers',
    occasions: ['Diwali', 'Raksha Bandhan', 'Birthday'],
    popularity: 93,
    inStock: true,
    personalizable: true,
    styleCollection: 'traditional-indian',
    styleTags: ['Traditional', 'Minimalist'],
    recipient: ['her', 'anyone'],
    hamperTheme: 'Self-Care Sundays',
    brands: ['Mamaearth'],
    defaultItemIds: ['sk-mama-ubtan-fw', 'sk-mama-ubtan-lotion', 'sk-mama-lip-balm'],
    packagingFeeINR: 99,
    routineNote: 'NAZRANA curated concept · Not an official brand gift set.',
  }),
  makeHamper({
    id: 'br-mama-everyday-beauty',
    name: 'Everyday Beauty Hamper',
    subtitle: 'Mamaearth concept · Cleanse, lotion & lip tint',
    description: 'Easy everyday beauty box pairing Vitamin C body lotion, Ubtan face wash, and natural rose lip balm.',
    category: 'Beauty and Skincare Hampers',
    occasions: ['Birthday', 'Bhai Dooj', 'Thank You'],
    popularity: 90,
    inStock: true,
    personalizable: true,
    styleCollection: 'minimalist',
    styleTags: ['Minimalist', 'Modern'],
    recipient: ['her', 'anyone'],
    hamperTheme: 'Self-Care Sundays',
    brands: ['Mamaearth'],
    defaultItemIds: ['sk-mama-ubtan-fw', 'sk-mama-body-lotion', 'sk-mama-lip-balm'],
    packagingFeeINR: 99,
    routineNote: 'NAZRANA curated concept · Not an official brand gift set.',
  }),
  makeHamper({
    id: 'br-mama-hair-skin',
    name: 'Hair & Skin Care Box',
    subtitle: 'Mamaearth concept · Rosemary oil & daily skin care',
    description: 'A thoughtful home-care hamper blending Rosemary hair oil with gentle Ubtan cleanser and Vitamin C body lotion.',
    category: 'Beauty and Skincare Hampers',
    occasions: ['Diwali', 'Housewarming', 'Birthday'],
    tag: 'Best Seller',
    popularity: 94,
    inStock: true,
    personalizable: true,
    styleCollection: 'traditional-indian',
    styleTags: ['Traditional', 'Minimalist'],
    recipient: ['her', 'him', 'anyone'],
    hamperTheme: 'Self-Care Sundays',
    brands: ['Mamaearth'],
    defaultItemIds: ['sk-mama-hair-oil', 'sk-mama-ubtan-fw', 'sk-mama-body-lotion'],
    packagingFeeINR: 99,
    routineNote: 'NAZRANA curated concept · Not an official brand gift set.',
  }),

  // Minimalist (3)
  makeHamper({
    id: 'br-min-starter-kit',
    name: 'The Skincare Starter Kit',
    subtitle: 'Minimalist concept · Gentle 3-step basics',
    description: 'A clean monochrome starter box: mild hydrating cleanser, oil-free Vitamin B5 moisturiser, and daily SPF 50 sunscreen.',
    category: 'Beauty and Skincare Hampers',
    occasions: ['Birthday', 'Graduation', 'Just Because'],
    tag: 'Best Seller',
    popularity: 96,
    inStock: true,
    personalizable: true,
    styleCollection: 'minimalist',
    styleTags: ['Minimalist', 'Modern'],
    recipient: ['her', 'him', 'anyone'],
    hamperTheme: 'Self-Care Sundays',
    brands: ['Minimalist'],
    defaultItemIds: ['sk-min-cleanser', 'sk-min-b5-moist', 'sk-min-sunscreen'],
    packagingFeeINR: 99,
    routineNote: 'NAZRANA curated concept · Not an official brand gift set.',
  }),
  makeHamper({
    id: 'br-min-everyday-essentials',
    name: 'The Everyday Essentials Box',
    subtitle: 'Minimalist concept · Cleanse, moisturise & SPF lip',
    description: 'Fragrance-free essentials suited for anyone: Aquaporin cleanser, Vitamin B5 gel cream, and SPF 30 lip balm.',
    category: 'Beauty and Skincare Hampers',
    occasions: ['Birthday', 'Thank You', 'Raksha Bandhan'],
    popularity: 91,
    inStock: true,
    personalizable: true,
    styleCollection: 'minimalist',
    styleTags: ['Minimalist'],
    recipient: ['her', 'him', 'anyone'],
    hamperTheme: 'Self-Care Sundays',
    brands: ['Minimalist'],
    defaultItemIds: ['sk-min-cleanser', 'sk-min-b5-moist', 'sk-min-lip-balm'],
    packagingFeeINR: 99,
    routineNote: 'NAZRANA curated concept · Not an official brand gift set.',
  }),
  makeHamper({
    id: 'br-min-glow-box',
    name: 'The Minimalist Glow Box',
    subtitle: 'Minimalist concept · Pure hydration & SPF edit',
    description: 'Elevated hydration curation combining hyaluronic + PGA serum with B5 oil-free cream, Aquaporin cleanser, and SPF 50.',
    category: 'Beauty and Skincare Hampers',
    occasions: ['Birthday', 'Anniversary', 'Just Because'],
    tag: 'Featured',
    popularity: 95,
    inStock: true,
    personalizable: true,
    styleCollection: 'minimalist',
    styleTags: ['Minimalist', 'Modern'],
    recipient: ['her', 'him', 'anyone'],
    hamperTheme: 'Self-Care Sundays',
    brands: ['Minimalist'],
    defaultItemIds: ['sk-min-hyaluronic', 'sk-min-cleanser', 'sk-min-b5-moist', 'sk-min-sunscreen'],
    packagingFeeINR: 99,
    routineNote: 'NAZRANA curated concept · Not an official brand gift set.',
  }),

  // Laneige (3)
  makeHamper({
    id: 'br-laneige-lip-collection',
    name: 'The Lip Care Collection',
    subtitle: 'Laneige concept · Day & night lip hydration duo',
    description: 'A soft blush keepsake featuring the overnight Lip Sleeping Mask paired with the glossy daytime Lip Glowy Balm.',
    category: 'Luxury Hampers',
    occasions: ['Birthday', 'Valentine', 'Anniversary'],
    tag: 'Featured',
    popularity: 98,
    inStock: true,
    personalizable: true,
    styleCollection: 'luxury',
    styleTags: ['Luxury', 'Cute & Aesthetic'],
    recipient: ['her'],
    hamperTheme: 'Self-Care Sundays',
    brands: ['Laneige'],
    defaultItemIds: ['sk-laneige-lip-mask', 'sk-laneige-glowy-balm'],
    packagingFeeINR: 129,
    routineNote: 'NAZRANA curated concept · Not an official brand gift set.',
  }),
  makeHamper({
    id: 'br-laneige-hydration-gift',
    name: 'The Hydration Gift Box',
    subtitle: 'Laneige concept · Water Bank, Refiner & lip care',
    description: 'Plush K-beauty hydration pairing Water Bank cream, Cream Skin Cerapeptide Refiner, and Berry Lip Sleeping Mask.',
    category: 'Luxury Hampers',
    occasions: ['Birthday', 'Anniversary', 'Wedding'],
    popularity: 96,
    inStock: true,
    personalizable: true,
    styleCollection: 'luxury',
    styleTags: ['Luxury', 'Minimalist'],
    recipient: ['her', 'anyone'],
    hamperTheme: 'Self-Care Sundays',
    brands: ['Laneige'],
    defaultItemIds: ['sk-laneige-water-bank', 'sk-laneige-cream-skin', 'sk-laneige-lip-mask'],
    packagingFeeINR: 129,
    routineNote: 'NAZRANA curated concept · Not an official brand gift set.',
  }),
  makeHamper({
    id: 'br-laneige-pamper-hamper',
    name: 'The Pamper Hamper',
    subtitle: 'Laneige concept · Overnight reset & glossy lip edit',
    description: 'An indulgent pearl-ivory box bringing together Water Sleeping Mask, Lip Sleeping Mask, and glossy daytime Lip Glowy Balm.',
    category: 'Luxury Hampers',
    occasions: ['Birthday', 'Eid', 'Diwali', 'Anniversary'],
    tag: 'New Arrival',
    popularity: 95,
    inStock: true,
    personalizable: true,
    styleCollection: 'luxury',
    styleTags: ['Luxury', 'Cute & Aesthetic'],
    recipient: ['her'],
    hamperTheme: 'Self-Care Sundays',
    brands: ['Laneige'],
    defaultItemIds: ['sk-laneige-sleeping-mask', 'sk-laneige-lip-mask', 'sk-laneige-glowy-balm'],
    packagingFeeINR: 129,
    routineNote: 'NAZRANA curated concept · Not an official brand gift set.',
  }),

  // Plum (3)
  makeHamper({
    id: 'br-plum-fragrance-box',
    name: 'The Fragrance Box',
    subtitle: 'Plum concept · Vanilla & tropical scent wardrobe',
    description: 'A joyful fragrance edit combining Vanilla Vibes mist, Hawaiian Rumba mist, and Vanilla Caramello pocket EDP.',
    category: 'Beauty and Skincare Hampers',
    occasions: ['Birthday', 'Valentine', 'Just Because'],
    tag: 'Featured',
    popularity: 96,
    inStock: true,
    personalizable: true,
    styleCollection: 'cute-coquette',
    styleTags: ['Cute & Aesthetic', 'Modern'],
    recipient: ['her'],
    hamperTheme: 'Self-Care Sundays',
    brands: ['Plum'],
    defaultItemIds: ['sk-plum-mist-vanilla', 'sk-plum-mist-hawaiian', 'sk-plum-edp-vanilla'],
    packagingFeeINR: 99,
    routineNote: 'NAZRANA curated concept · Not an official brand gift set.',
  }),
  makeHamper({
    id: 'br-plum-body-care',
    name: 'The Body Care Hamper',
    subtitle: 'Plum concept · Layered vanilla caramel ritual',
    description: 'Sweet comforting layering with Vanilla Caramello body lotion and matching Vanilla Vibes body mist.',
    category: 'Beauty and Skincare Hampers',
    occasions: ['Birthday', 'Raksha Bandhan', 'Thank You'],
    popularity: 92,
    inStock: true,
    personalizable: true,
    styleCollection: 'modern-aesthetic',
    styleTags: ['Cute & Aesthetic'],
    recipient: ['her', 'anyone'],
    hamperTheme: 'Self-Care Sundays',
    brands: ['Plum'],
    defaultItemIds: ['sk-plum-lotion-vanilla', 'sk-plum-mist-vanilla'],
    packagingFeeINR: 99,
    routineNote: 'NAZRANA curated concept · Not an official brand gift set.',
  }),
  makeHamper({
    id: 'br-plum-beauty-essentials',
    name: 'The Beauty Essentials Box',
    subtitle: 'Plum concept · Cleanse, soften & spritz',
    description: 'Everything needed for a fresh everyday gift: Green Tea face wash, Vanilla Caramello lotion, and Hawaiian Rumba body mist.',
    category: 'Beauty and Skincare Hampers',
    occasions: ['Birthday', 'Bhai Dooj', 'Just Because'],
    popularity: 93,
    inStock: true,
    personalizable: true,
    styleCollection: 'modern-aesthetic',
    styleTags: ['Modern', 'Cute & Aesthetic'],
    recipient: ['her', 'anyone'],
    hamperTheme: 'Self-Care Sundays',
    brands: ['Plum'],
    defaultItemIds: ['sk-plum-face-wash', 'sk-plum-lotion-vanilla', 'sk-plum-mist-hawaiian'],
    packagingFeeINR: 99,
    routineNote: 'NAZRANA curated concept · Not an official brand gift set.',
  }),

  // mCaffeine (3)
  makeHamper({
    id: 'br-mcaf-coffee-body-care',
    name: 'The Coffee Body Care Box',
    subtitle: 'mCaffeine concept · Scrub, wash & berry lip balm',
    description: 'Rich espresso bath indulgence featuring Naked & Raw Coffee Body Scrub, Coffee Body Wash with Cocoa, and Lip Juice Tinted Lip Balm.',
    category: 'Beauty and Skincare Hampers',
    occasions: ['Birthday', 'Diwali', 'Just Because'],
    tag: 'Best Seller',
    popularity: 96,
    inStock: true,
    personalizable: true,
    styleCollection: 'modern-aesthetic',
    styleTags: ['Modern', 'Minimalist'],
    recipient: ['her', 'him', 'anyone'],
    hamperTheme: 'Self-Care Sundays',
    brands: ['mCaffeine'],
    defaultItemIds: ['sk-mcaf-scrub', 'sk-mcaf-body-wash', 'sk-mcaf-lip-balm'],
    packagingFeeINR: 99,
    routineNote: 'NAZRANA curated concept · Not an official brand gift set.',
  }),
  makeHamper({
    id: 'br-mcaf-coffee-glow',
    name: 'The Coffee Glow Hamper',
    subtitle: 'mCaffeine concept · Coffee scrub & perfume lotion',
    description: 'A comforting café-inspired body box blending signature Coffee Body Scrub with Sweet Escape Perfume Body Lotion.',
    category: 'Beauty and Skincare Hampers',
    occasions: ['Birthday', 'Thank You', 'Raksha Bandhan'],
    popularity: 91,
    inStock: true,
    personalizable: true,
    styleCollection: 'modern-aesthetic',
    styleTags: ['Modern'],
    recipient: ['her', 'him', 'anyone'],
    hamperTheme: 'Self-Care Sundays',
    brands: ['mCaffeine'],
    defaultItemIds: ['sk-mcaf-scrub', 'sk-mcaf-body-lotion'],
    packagingFeeINR: 99,
    routineNote: 'NAZRANA curated concept · Not an official brand gift set.',
  }),
  makeHamper({
    id: 'br-mcaf-self-care',
    name: 'The Self-Care Gift Box',
    subtitle: 'mCaffeine concept · Coffee, cocoa & berry lip box',
    description: 'Ultimate cozy weekend gifting with Coffee Body Scrub, Coffee Body Wash with Cocoa, whipped Choco Body Butter, and Berry Blush Lip Juice Balm.',
    category: 'Luxury Hampers',
    occasions: ['Birthday', 'Anniversary', 'Diwali', 'Just Because'],
    tag: 'Featured',
    popularity: 95,
    inStock: true,
    personalizable: true,
    styleCollection: 'luxury',
    styleTags: ['Luxury', 'Modern'],
    recipient: ['her', 'him', 'anyone'],
    hamperTheme: 'Self-Care Sundays',
    brands: ['mCaffeine'],
    defaultItemIds: ['sk-mcaf-scrub', 'sk-mcaf-body-wash', 'sk-mcaf-body-butter', 'sk-mcaf-lip-balm'],
    packagingFeeINR: 99,
    routineNote: 'NAZRANA curated concept · Not an official brand gift set.',
  }),
];

export const ALL_SKINCARE_HAMPERS: IndianSkincareHamper[] = [
  ...INDIAN_SKINCARE_HAMPERS,
  ...BRAND_CURATED_HAMPERS,
];

export function getSkincareItemById(id: string): SkincareProductItem | undefined {
  return INDIAN_SKINCARE_ITEMS.find((i) => i.id === id);
}

export function getBrandProfileBySlug(slug: BrandSlug): SkincareBrandProfile | undefined {
  return SKINCARE_BRAND_PROFILES.find((b) => b.slug === slug);
}

export function getBrandProfileByName(name: ApprovedSkincareBrand): SkincareBrandProfile | undefined {
  return SKINCARE_BRAND_PROFILES.find((b) => b.name === name);
}

export function getProductsByBrand(brand: ApprovedSkincareBrand): SkincareProductItem[] {
  return INDIAN_SKINCARE_ITEMS.filter((i) => i.brand === brand);
}

export function getCuratedHampersByBrand(brand: ApprovedSkincareBrand): IndianSkincareHamper[] {
  return BRAND_CURATED_HAMPERS.filter((h) => h.brands.includes(brand));
}

export function skincareItemToBuilderItem(
  item: SkincareProductItem,
  variant?: SkincareVariantOption
): BuilderItem {
  const chosen = variant ?? item.variants[0];
  const price = chosen ? chosen.samplePriceINR : item.samplePriceINR;
  const label = chosen ? chosen.label : item.size;
  const variantSuffix = chosen ? ` · ${chosen.size}` : '';
  return {
    id: chosen ? `${item.id}::${chosen.id}` : item.id,
    name: `${item.brand} ${item.name}${variantSuffix}`,
    category: 'Skincare products',
    price,
    priceINR: price,
    unitLabel: label,
    description: item.note,
    toneHex: item.toneHex,
    styleOrigin: 'Modern',
    recipient: ['her', 'him', 'anyone'],
    audience: 'universal',
    sectionGroup: item.brand,
    image: chosen?.image ?? item.image,
  };
}
