import {
  AudienceCategoryMeta,
  AudienceProductItem,
  AudienceSectionId,
  BoysTraditionalSubcollection,
  BuilderDecorationOption,
  BuilderItem,
  BuilderItemCategory,
  HamperProduct,
} from '../types/hamper';
import { ALL_BUILDER_ITEMS, IMG_TRAD_HERO } from './catalog';

// Newly generated editorial photography for Boys & Girls collections
export const IMG_BOYS_HERO = '/src/assets/images/boys_hero_luxury_hamper_1797658458061.jpg';
export const IMG_BOYS_GROOMING = '/src/assets/images/boys_grooming_perfume_1797658460334.jpg';
export const IMG_BOYS_TECH_COFFEE = '/src/assets/images/boys_tech_coffee_lifestyle_1797658461360.jpg';
export const IMG_BOYS_TRADITIONAL = '/src/assets/images/boys_traditional_festive_1797658461000.jpg';
export const IMG_GIRLS_HERO = '/src/assets/images/girls_hero_korean_hamper_1797658461209.jpg';
export const IMG_GIRLS_STATIONERY = '/src/assets/images/girls_stationery_cute_extras_1797658461385.jpg';

const IMG_TRAD_MENS = '/src/assets/images/trad_mens_festive_attar_1797658192067.jpg';
const IMG_TRAD_DIWALI = '/src/assets/images/trad_diwali_diya_mithai_1797658190894.jpg';
const IMG_TRAD_JEWELLERY = '/src/assets/images/trad_jewellery_jhumka_1797658189746.jpg';
const IMG_TRAD_BRIDESMAID = '/src/assets/images/trad_wedding_bridesmaid_1797658190429.jpg';
const IMG_CHOCOLATE = '/src/assets/images/hamper_chocolate_truffle_1797412970309.jpg';
const IMG_CORPORATE = '/src/assets/images/hamper_corporate_executive_1797412972623.jpg';
const IMG_FESTIVAL = '/src/assets/images/hamper_festival_celebration_1797412972920.jpg';
const IMG_BIRTHDAY = '/src/assets/images/hamper_birthday_blush_1797412971193.jpg';
const IMG_SKINCARE = '/src/assets/images/hamper_skincare_botanical_1797412971440.jpg';
const IMG_SIGNATURE = '/src/assets/images/hero_signature_hamper_1797412970882.jpg';

export const BOYS_TRADITIONAL_SUBCOLLECTIONS: BoysTraditionalSubcollection[] = [
  'Rakhi gifting',
  'Diwali gifting',
  'Wedding gifting',
  'Engagement gifting',
  'Festive gifting',
  'Traditional birthday hampers',
];

export const BOYS_CATEGORY_META: AudienceCategoryMeta[] = [
  {
    id: 'jewellery-accessories',
    code: 'A',
    title: 'Jewellery and Accessories',
    shortTitle: 'Jewellery & Accessories',
    tagline: 'Chains, bracelets, rings, watches, wallets, belts & cufflinks',
    image: IMG_BOYS_HERO,
  },
  {
    id: 'grooming-care',
    code: 'B',
    title: 'Grooming and Personal Care',
    shortTitle: 'Grooming & Care',
    tagline: 'Perfumes, beard kits, skincare, hair styling & shaving essentials',
    image: IMG_BOYS_GROOMING,
  },
  {
    id: 'fashion-lifestyle',
    code: 'C',
    title: 'Fashion and Lifestyle',
    shortTitle: 'Fashion & Lifestyle',
    tagline: 'Sling bags, crossbody packs, laptop sleeves, gym bags & tees',
    image: IMG_BOYS_TECH_COFFEE,
  },
  {
    id: 'tech-gadgets',
    code: 'D',
    title: 'Technology and Gadgets',
    shortTitle: 'Tech & Gadgets',
    tagline: 'Phone stands, cable organisers, earbud cases & desk gear',
    image: IMG_BOYS_TECH_COFFEE,
  },
  {
    id: 'coffee-treats',
    code: 'E',
    title: 'Coffee, Food and Treats',
    shortTitle: 'Coffee & Treats',
    tagline: 'Specialty coffee, brownies, snack boxes, travel mugs & sippers',
    image: IMG_CHOCOLATE,
  },
  {
    id: 'stationery-hobbies',
    code: 'F',
    title: 'Stationery and Hobbies',
    shortTitle: 'Stationery & Hobbies',
    tagline: 'Pens, journals, books, gaming, sports, fitness & travel kits',
    image: IMG_CORPORATE,
  },
  {
    id: 'personalised-gifts',
    code: 'G',
    title: 'Personalised Gifts',
    shortTitle: 'Personalised Gifts',
    tagline: 'Engraved wallets, custom keychains, LED lamps & memory albums',
    image: IMG_BOYS_HERO,
  },
  {
    id: 'traditional-gifting',
    code: 'T',
    title: 'Traditional Gifting for Boys',
    shortTitle: 'Traditional Boys Edit',
    tagline: 'Rudraksha bracelets, stoles, attars, cufflinks, mithai & diyas',
    image: IMG_BOYS_TRADITIONAL,
    isTraditional: true,
  },
];

export const GIRLS_CATEGORY_META: AudienceCategoryMeta[] = [
  {
    id: 'jewellery-accessories',
    code: 'A',
    title: 'Jewellery & Korean Accessories',
    shortTitle: 'Jewellery & Korean',
    tagline: 'Freshwater pearls, Korean accents, dainty rings & charm bracelets',
    image: IMG_GIRLS_HERO,
  },
  {
    id: 'hair-cute-extras',
    code: 'B',
    title: 'Hair Accessories & Cute Extras',
    shortTitle: 'Hair & Cute Extras',
    tagline: 'Claw clips, silk scrunchies, bows, pearl pins & plush charms',
    image: IMG_GIRLS_STATIONERY,
  },
  {
    id: 'beauty-skincare',
    code: 'C',
    title: 'Beauty and Skincare',
    shortTitle: 'Beauty & Skincare',
    tagline: 'Lip glosses, botanical serums, rose mist, masks & fine fragrances',
    image: IMG_SKINCARE,
  },
  {
    id: 'fashion-lifestyle',
    code: 'D',
    title: 'Fashion and Bags',
    shortTitle: 'Fashion & Bags',
    tagline: 'Mini shoulder bags, quilted pouches, scarves & silk eye masks',
    image: IMG_BIRTHDAY,
  },
  {
    id: 'stationery-hobbies',
    code: 'E',
    title: 'Stationery, Books & Coffee Treats',
    shortTitle: 'Stationery & Treats',
    tagline: 'Pastel planners, gel pens, macarons, ceramic mugs & teas',
    image: IMG_GIRLS_STATIONERY,
  },
  {
    id: 'personalised-gifts',
    code: 'F',
    title: 'Personalised Gifts',
    shortTitle: 'Personalised Gifts',
    tagline: 'Initial pendants, custom mugs, LED lamps, albums & foil cards',
    image: IMG_SIGNATURE,
  },
  {
    id: 'traditional-gifting',
    code: 'T',
    title: 'Traditional Indian for Girls',
    shortTitle: 'Traditional Girls Edit',
    tagline: 'Kundan sets, jhumkas, chandbalis, potli bags, mehendi & bindis',
    image: IMG_TRAD_JEWELLERY,
    isTraditional: true,
  },
];

function mkItem(
  id: string,
  audience: 'boys' | 'girls',
  sectionId: AudienceSectionId,
  sectionTitle: string,
  builderCategory: BuilderItemCategory,
  name: string,
  priceINR: number,
  unitLabel: string,
  description: string,
  image: string,
  toneHex: string,
  styleOrigin: 'Modern' | 'Traditional' | 'Universal' = 'Modern'
): AudienceProductItem {
  return {
    id,
    name,
    audience,
    sectionId,
    sectionTitle,
    builderCategory,
    priceINR,
    price: priceINR,
    unitLabel,
    description,
    image,
    toneHex,
    isTraditional: styleOrigin === 'Traditional',
    styleOrigin,
  };
}

// ============================================================
// COMPLETE BOYS INDIVIDUAL PRODUCT CATALOGUE (105 REAL ITEMS)
// ============================================================
export const BOYS_INDIVIDUAL_PRODUCTS: AudienceProductItem[] = [
  // A. Jewellery and Accessories (21)
  mkItem('by-a-01', 'boys', 'jewellery-accessories', 'Jewellery and Accessories', 'Accessories', 'Stainless Steel Curb Chain', 699, '22-inch Chain', 'Tarnish-resistant 316L brushed steel chain built for daily wear.', IMG_BOYS_HERO, '#9B9FA3'),
  mkItem('by-a-02', 'boys', 'jewellery-accessories', 'Jewellery and Accessories', 'Accessories', 'Sterling Silver Box Chain', 1499, '925 Silver', 'Sleek hallmarked silver link chain with lobster clasp.', IMG_BOYS_HERO, '#C6CBD0'),
  mkItem('by-a-03', 'boys', 'jewellery-accessories', 'Jewellery and Accessories', 'Accessories', 'Minimalist Bar Pendant Necklace', 799, 'Steel Necklace', 'Clean matte-silver geometric vertical bar pendant.', IMG_BOYS_HERO, '#6E7378'),
  mkItem('by-a-04', 'boys', 'jewellery-accessories', 'Jewellery and Accessories', 'Accessories', 'Braided Espresso Leather Bracelet', 599, 'Magnetic Clasp', 'Full-grain braided leather cuff with matte black clasp.', IMG_BOYS_HERO, '#4A3628'),
  mkItem('by-a-05', 'boys', 'jewellery-accessories', 'Jewellery and Accessories', 'Accessories', 'Stainless Steel Link Bracelet', 849, 'Brushed Steel', 'Heavyweight waterproof steel wrist bracelet with satin sheen.', IMG_BOYS_HERO, '#8F969C'),
  mkItem('by-a-06', 'boys', 'jewellery-accessories', 'Jewellery and Accessories', 'Accessories', 'Lava & Matte Onyx Beaded Bracelet', 499, '8mm Beads', 'Stretch natural volcanic stone and obsidian wrist stack.', IMG_BOYS_HERO, '#2D2A29'),
  mkItem('by-a-07', 'boys', 'jewellery-accessories', 'Jewellery and Accessories', 'Accessories', 'Minimalist Couple Magnet Bracelets', 749, 'Set of 2', 'Matching braided cord bracelets with interlocking steel charms.', IMG_BOYS_HERO, '#3B3632', 'Universal'),
  mkItem('by-a-08', 'boys', 'jewellery-accessories', 'Jewellery and Accessories', 'Accessories', 'Minimalist Matte Signet Ring', 449, 'Stainless Steel', 'Slim comfort-fit band in brushed gunmetal steel.', IMG_BOYS_HERO, '#4E5357'),
  mkItem('by-a-09', 'boys', 'jewellery-accessories', 'Jewellery and Accessories', 'Accessories', 'Adjustable Open Cuff Ring', 399, 'Free Size', 'Sculpted open-ended silver ring designed for effortless fit.', IMG_BOYS_HERO, '#A7ADB2'),
  mkItem('by-a-10', 'boys', 'jewellery-accessories', 'Jewellery and Accessories', 'Accessories', 'Obsidian Minimalist Analog Watch', 2499, 'Steel Strap', 'Japanese quartz timepiece with slim matte dial and brushed links.', IMG_BOYS_HERO, '#222120'),
  mkItem('by-a-11', 'boys', 'jewellery-accessories', 'Jewellery and Accessories', 'Accessories', 'Polarised Wayfarer Sunglasses', 1199, 'UV400 Case', 'Classic tortoiseshell matte frame with anti-glare lenses.', IMG_BOYS_TECH_COFFEE, '#4F3B2C'),
  mkItem('by-a-12', 'boys', 'jewellery-accessories', 'Jewellery and Accessories', 'Accessories', 'Slim Canvas Everyday Wallet', 699, 'RFID Safe', 'Lightweight minimalist bifold wallet for modern carry.', IMG_BOYS_HERO, '#3C3E40'),
  mkItem('by-a-13', 'boys', 'jewellery-accessories', 'Jewellery and Accessories', 'Accessories', 'Full-Grain Black Leather Wallet', 1299, 'Gift Boxed', 'Hand-stitched genuine leather wallet with 8 card slots.', IMG_BOYS_HERO, '#252220'),
  mkItem('by-a-14', 'boys', 'jewellery-accessories', 'Jewellery and Accessories', 'Accessories', 'Brushed Leather Card Holder', 599, '6-Slot Slim', 'Pocket-friendly walnut leather card sleeve with pull tab.', IMG_BOYS_TECH_COFFEE, '#6B4C35'),
  mkItem('by-a-15', 'boys', 'jewellery-accessories', 'Jewellery and Accessories', 'Accessories', 'Metal & Leather Valet Keychain', 349, 'Brass Ring', 'Weighted leather strap keychain with matte brass hardware.', IMG_BOYS_HERO, '#8C6C3F'),
  mkItem('by-a-16', 'boys', 'jewellery-accessories', 'Jewellery and Accessories', 'Accessories', 'Reversible Leather Dress Belt', 1099, 'Black / Tan', 'Tailored full-grain belt with swivel brushed nickel buckle.', IMG_BOYS_HERO, '#342A24'),
  mkItem('by-a-17', 'boys', 'jewellery-accessories', 'Jewellery and Accessories', 'Accessories', 'Knurled Brass Cufflinks Pair', 899, 'Velvet Box', 'Precision-machined round dress cufflinks for formal cuffs.', IMG_BOYS_TRADITIONAL, '#B38A47', 'Universal'),
  mkItem('by-a-18', 'boys', 'jewellery-accessories', 'Jewellery and Accessories', 'Accessories', 'Minimalist Twill Baseball Cap', 549, 'Adjustable', 'Washed charcoal cotton-twill structured everyday cap.', IMG_BOYS_TECH_COFFEE, '#45474A'),
  mkItem('by-a-19', 'boys', 'jewellery-accessories', 'Jewellery and Accessories', 'Accessories', 'Ribbed Merino Knit Beanie', 649, 'Unisex Fit', 'Soft cuffed fisherman beanie in deep slate espresso.', IMG_BOYS_TECH_COFFEE, '#3A3532'),
  mkItem('by-a-20', 'boys', 'jewellery-accessories', 'Jewellery and Accessories', 'Accessories', 'Stylish Geometric Crew Socks', 449, 'Pack of 3', 'Combed cotton dress socks in charcoal, oat, and navy.', IMG_BOYS_GROOMING, '#3D4854'),
  mkItem('by-a-21', 'boys', 'jewellery-accessories', 'Jewellery and Accessories', 'Accessories', 'Silk Tie & Pocket Square Set', 999, 'Boxed Duo', 'Midnight woven jacquard necktie paired with matching pocket square.', IMG_BOYS_HERO, '#24303F'),

  // B. Grooming and Personal Care (15)
  mkItem('by-b-01', 'boys', 'grooming-care', 'Grooming and Personal Care', 'Perfumes', 'Cedar & Vetiver Mini Perfume', 499, '15ml Spray', 'Concentrated travel-size woody aromatic eau de parfum.', IMG_BOYS_GROOMING, '#5A4A36'),
  mkItem('by-b-02', 'boys', 'grooming-care', 'Grooming and Personal Care', 'Perfumes', 'Noir Oud Pocket Perfume Atomiser', 299, '10ml Slim', 'Flat credit-card atomiser blended with oud and black pepper.', IMG_BOYS_GROOMING, '#2B2523'),
  mkItem('by-b-03', 'boys', 'grooming-care', 'Grooming and Personal Care', 'Perfumes', 'Reserve Luxury Perfume Discovery Set', 1899, '3 × 30ml', 'Curated trio of Cedar Oud, Marine Bergamot, and Smoked Amber.', IMG_BOYS_GROOMING, '#41352A'),
  mkItem('by-b-04', 'boys', 'grooming-care', 'Grooming and Personal Care', 'Perfumes', 'Fresh Botanical Mineral Deodorant', 399, '150ml Mist', 'Aluminium-free crisp bergamot and sage all-day freshness.', IMG_BOYS_GROOMING, '#4B5E58'),
  mkItem('by-b-05', 'boys', 'grooming-care', 'Grooming and Personal Care', 'Skincare products', 'Cold-Pressed Argan & Cedar Beard Oil', 499, '30ml Dropper', 'Non-greasy conditioning blend for softer, healthier beards.', IMG_BOYS_GROOMING, '#6E4C28'),
  mkItem('by-b-06', 'boys', 'grooming-care', 'Grooming and Personal Care', 'Skincare products', 'Complete Beard Grooming Kit', 1199, '4-Piece Set', 'Includes beard oil, balm, walnut comb, and bristle brush.', IMG_BOYS_GROOMING, '#54402E'),
  mkItem('by-b-07', 'boys', 'grooming-care', 'Grooming and Personal Care', 'Skincare products', 'Activated Charcoal & Mint Face Wash', 349, '100ml Tube', 'Deep-cleansing foaming gel to lift oil and urban dust.', IMG_BOYS_GROOMING, '#26282A'),
  mkItem('by-b-08', 'boys', 'grooming-care', 'Grooming and Personal Care', 'Skincare products', 'Matte Oil-Free Daily Moisturiser', 449, '75ml Pump', 'Fast-absorbing niacinamide hydration with zero shine.', IMG_BOYS_GROOMING, '#5A6065'),
  mkItem('by-b-09', 'boys', 'grooming-care', 'Grooming and Personal Care', 'Skincare products', 'Invisible Matte SPF 50 Sunscreen', 549, '50ml Tube', 'Zero white-cast broad spectrum gel sunscreen.', IMG_BOYS_GROOMING, '#8B7D6B'),
  mkItem('by-b-10', 'boys', 'grooming-care', 'Grooming and Personal Care', 'Skincare products', 'Shea & Beeswax Matte Lip Balm', 199, '12g Stick', 'Soothing non-glossy balm with eucalyptus mint.', IMG_BOYS_GROOMING, '#A99C8A'),
  mkItem('by-b-11', 'boys', 'grooming-care', 'Grooming and Personal Care', 'Skincare products', 'Strong Hold Matte Hair Wax', 399, '100g Tin', 'Reworkable natural clay hold with zero stiffness.', IMG_BOYS_GROOMING, '#383431'),
  mkItem('by-b-12', 'boys', 'grooming-care', 'Grooming and Personal Care', 'Skincare products', 'Argan Hair Styling Cream', 429, '120ml Tube', 'Lightweight frizz-control cream for textured natural styles.', IMG_BOYS_GROOMING, '#686056'),
  mkItem('by-b-13', 'boys', 'grooming-care', 'Grooming and Personal Care', 'Skincare products', 'Sea Salt & Sandalwood Body Wash', 479, '250ml Bottle', 'Invigorating sulphate-free cleanser with woody finish.', IMG_BOYS_GROOMING, '#3D484B'),
  mkItem('by-b-14', 'boys', 'grooming-care', 'Grooming and Personal Care', 'Skincare products', 'Heritage Wet Shaving Kit', 1399, 'Brush + Balm', 'Badger-soft shaving brush, cream, and cooling aftershave balm.', IMG_BOYS_GROOMING, '#4A392F'),
  mkItem('by-b-15', 'boys', 'grooming-care', 'Grooming and Personal Care', 'Skincare products', "Men's Daily Skincare Ritual Kit", 1499, '3-Step Box', 'Face wash, vitamin C serum, and matte SPF 50 moisturiser.', IMG_BOYS_GROOMING, '#2F363B'),

  // C. Fashion and Lifestyle (11)
  mkItem('by-c-01', 'boys', 'fashion-lifestyle', 'Fashion and Lifestyle', 'Accessories', 'Minimalist Urban Mini Sling Bag', 1299, 'Water-Resistant', 'Compact crossbody sling with concealed zip pocket.', IMG_BOYS_TECH_COFFEE, '#2E3134'),
  mkItem('by-c-02', 'boys', 'fashion-lifestyle', 'Fashion and Lifestyle', 'Accessories', 'Canvas & Leather Crossbody Bag', 1599, 'Adjustable Strap', 'Daypack messenger silhouette in matte charcoal canvas.', IMG_BOYS_TECH_COFFEE, '#45433F'),
  mkItem('by-c-03', 'boys', 'fashion-lifestyle', 'Fashion and Lifestyle', 'Accessories', 'Heavyweight Structured Tote Bag', 799, '420 GSM Cotton', 'Everyday carryall tote with reinforced leather handles.', IMG_CORPORATE, '#35312D'),
  mkItem('by-c-04', 'boys', 'fashion-lifestyle', 'Fashion and Lifestyle', 'Accessories', 'Leather Dopp Travel Pouch', 899, 'Waterproof Lining', 'Organised zip toiletry & essentials pouch for weekends.', IMG_BOYS_TECH_COFFEE, '#4E392B'),
  mkItem('by-c-05', 'boys', 'fashion-lifestyle', 'Fashion and Lifestyle', 'Accessories', 'Padded Wool-Felt Laptop Sleeve', 1199, '14–16 Inch', 'Shock-absorbent charcoal sleeve with magnetic leather flap.', IMG_BOYS_TECH_COFFEE, '#56585B'),
  mkItem('by-c-06', 'boys', 'fashion-lifestyle', 'Fashion and Lifestyle', 'Accessories', 'Weekender Duffel Gym Bag', 1899, '32L Capacity', 'Separate shoe compartment and matte black hardware.', IMG_BOYS_HERO, '#242527'),
  mkItem('by-c-07', 'boys', 'fashion-lifestyle', 'Fashion and Lifestyle', 'Accessories', 'Monogram Suede Peak Cap', 699, 'Curved Brim', 'Structured brushed-cotton cap in warm olive taupe.', IMG_BOYS_TECH_COFFEE, '#585A4B'),
  mkItem('by-c-08', 'boys', 'fashion-lifestyle', 'Fashion and Lifestyle', 'Accessories', 'Bamboo Cushion Premium Socks', 549, 'Pack of 3', 'Breathable anti-odour executive ankle and crew socks.', IMG_BOYS_GROOMING, '#3B3B3C'),
  mkItem('by-c-09', 'boys', 'fashion-lifestyle', 'Fashion and Lifestyle', 'Accessories', 'Matte Aviator Polarised Sunglasses', 1399, 'Hard Case', 'Lightweight gunmetal metal frame with dark smoke lenses.', IMG_BOYS_TECH_COFFEE, '#3A3A3A'),
  mkItem('by-c-10', 'boys', 'fashion-lifestyle', 'Fashion and Lifestyle', 'Personalized products', 'Personalised Heavyweight T-Shirt', 999, 'Custom Initial', '240 GSM oversized cotton tee with subtle embroidered monogram.', IMG_BOYS_HERO, '#2B2B2E'),
  mkItem('by-c-11', 'boys', 'fashion-lifestyle', 'Fashion and Lifestyle', 'Accessories', 'Curated Fashion Accessory Trio', 1099, 'Lapel + Clip + Pin', 'Tie bar, lapel pin, and minimalist cuff ring in gift tray.', IMG_BOYS_HERO, '#7E6540'),

  // D. Technology and Gadgets (11)
  mkItem('by-d-01', 'boys', 'tech-gadgets', 'Technology and Gadgets', 'Other gift items', 'Brushed Aluminum Phone Stand', 599, 'Foldable Desk', 'Weighted non-slip desktop mount with adjustable angle.', IMG_BOYS_TECH_COFFEE, '#9BA0A5'),
  mkItem('by-d-02', 'boys', 'tech-gadgets', 'Technology and Gadgets', 'Other gift items', 'Magnetic Car & Desk Mobile Holder', 649, '360° Swivel', 'Minimalist matte-black universal phone cradle.', IMG_BOYS_TECH_COFFEE, '#292A2D'),
  mkItem('by-d-03', 'boys', 'tech-gadgets', 'Technology and Gadgets', 'Other gift items', 'Espresso Leather Cable Organiser', 499, 'Snap Roll', 'Full-grain leather cord wrap keeping chargers tangle-free.', IMG_BOYS_TECH_COFFEE, '#4A3122'),
  mkItem('by-d-04', 'boys', 'tech-gadgets', 'Technology and Gadgets', 'Other gift items', 'Braided 65W Fast Charging Cable', 449, '1.5m USB-C', 'Reinforced nylon braided cable with zinc alloy tips.', IMG_BOYS_TECH_COFFEE, '#313235'),
  mkItem('by-d-05', 'boys', 'tech-gadgets', 'Technology and Gadgets', 'Other gift items', 'Matte Silicone Earbud Case & Clip', 349, 'Shockproof', 'Protective minimalist pod case with matte carabiner hook.', IMG_BOYS_TECH_COFFEE, '#3E4347'),
  mkItem('by-d-06', 'boys', 'tech-gadgets', 'Technology and Gadgets', 'Other gift items', 'Curated Vinyl Laptop Sticker Pack', 249, '20 Die-Cut', 'Waterproof matte aesthetic tech, travel, and coffee decals.', IMG_BOYS_TECH_COFFEE, '#606B74'),
  mkItem('by-d-07', 'boys', 'tech-gadgets', 'Technology and Gadgets', 'Other gift items', 'Wool-Felt Minimalist Mouse Pad', 499, 'Desk Mat', 'Smooth tracking surface with anti-slip cork base.', IMG_CORPORATE, '#525254'),
  mkItem('by-d-08', 'boys', 'tech-gadgets', 'Technology and Gadgets', 'Other gift items', 'Matte Metallic Pop Socket Grip', 299, 'Collapsible', 'Ultra-slim brushed aluminum phone grip and kickstand.', IMG_BOYS_TECH_COFFEE, '#73767A'),
  mkItem('by-d-09', 'boys', 'tech-gadgets', 'Technology and Gadgets', 'Other gift items', 'Walnut & Brass Desk Organiser', 1199, 'Catchall Tray', 'Carved tray for keys, watch, earbuds, and daily pens.', IMG_BOYS_TECH_COFFEE, '#5D442F'),
  mkItem('by-d-10', 'boys', 'tech-gadgets', 'Technology and Gadgets', 'Other gift items', 'Matte Leather-Trim Phone Cover', 699, 'MagSafe Ready', 'Slim protective frame with soft microfibre lining.', IMG_BOYS_HERO, '#2B2826'),
  mkItem('by-d-11', 'boys', 'tech-gadgets', 'Technology and Gadgets', 'Other gift items', 'All-in-One Tech Accessory Kit', 1599, '6-in-1 Zip Case', 'Cable roll, adapters, cleaning pen, phone stand & microfibre cloth.', IMG_BOYS_TECH_COFFEE, '#2E3236'),

  // E. Coffee, Food and Treats (11)
  mkItem('by-e-01', 'boys', 'coffee-treats', 'Coffee, Food and Treats', 'Snacks', 'Single-Estate Arabica Coffee Tin', 649, '250g Ground', 'Small-batch dark roast with cocoa and toasted hazelnut notes.', IMG_BOYS_HERO, '#3B281E'),
  mkItem('by-e-02', 'boys', 'coffee-treats', 'Coffee, Food and Treats', 'Snacks', 'Artisan Pour-Over Coffee Sachets', 399, 'Pack of 10', 'Travel-ready drip bags roasted fresh for rich aroma.', IMG_CORPORATE, '#5A3E2B'),
  mkItem('by-e-03', 'boys', 'coffee-treats', 'Coffee, Food and Treats', 'Snacks', 'Belgian Dark Hot Chocolate Mix', 449, '200g Tin', 'Velvety 70% dark drinking chocolate dusted with vanilla.', IMG_CHOCOLATE, '#4A2C22'),
  mkItem('by-e-04', 'boys', 'coffee-treats', 'Coffee, Food and Treats', 'Snacks', 'Sea-Salt Espresso Chunk Cookies', 349, 'Box of 6', 'Crisp-edged bakery cookies studded with dark chocolate chunks.', IMG_CHOCOLATE, '#7B5436'),
  mkItem('by-e-05', 'boys', 'coffee-treats', 'Coffee, Food and Treats', 'Snacks', 'Fudgy Hazelnut Walnut Brownies', 429, 'Box of 4', 'Rich small-batch baked brownies finished with roasted nuts.', IMG_CHOCOLATE, '#442C20'),
  mkItem('by-e-06', 'boys', 'coffee-treats', 'Coffee, Food and Treats', 'Chocolates', 'Single-Origin Dark Chocolate Trio', 599, '3 × 80g Bars', '70% Madagascar, roasted almond, and sea-salt caramel bars.', IMG_CHOCOLATE, '#3E2A22'),
  mkItem('by-e-07', 'boys', 'coffee-treats', 'Coffee, Food and Treats', 'Snacks', 'Gourmet Savoury Snack Box', 749, '5 Artisan Packs', 'Peri-peri almonds, rosemary crisps, spiced cashews & pretzels.', IMG_FESTIVAL, '#9A7440'),
  mkItem('by-e-08', 'boys', 'coffee-treats', 'Coffee, Food and Treats', 'Chocolates', 'Retro Artisan Candy & Dragee Box', 449, 'Assorted Tin', 'Dark chocolate espresso beans, mints, and sour fruit bites.', IMG_CHOCOLATE, '#6A4C3E'),
  mkItem('by-e-09', 'boys', 'coffee-treats', 'Coffee, Food and Treats', 'Personalized products', 'Personalised Matte Ceramic Mug', 499, '350ml Custom', 'Stoneware coffee mug custom-printed with name or quote.', IMG_CORPORATE, '#34312E'),
  mkItem('by-e-10', 'boys', 'coffee-treats', 'Coffee, Food and Treats', 'Other gift items', 'Obsidian Insulated Travel Mug', 899, '420ml Leakproof', 'Double-wall stainless tumbler keeping brews hot for 6 hours.', IMG_BOYS_TECH_COFFEE, '#202122'),
  mkItem('by-e-11', 'boys', 'coffee-treats', 'Coffee, Food and Treats', 'Other gift items', 'Matte Steel Vacuum Sipper Bottle', 799, '750ml BPA-Free', 'Minimalist workout and commute bottle with carry loop.', IMG_BOYS_TECH_COFFEE, '#394044'),

  // F. Stationery and Hobbies (12)
  mkItem('by-f-01', 'boys', 'stationery-hobbies', 'Stationery and Hobbies', 'Accessories', 'Weighted Brushed Brass Roller Pen', 649, 'Refillable', 'Executive knurled grip pen with smooth black gel ink.', IMG_BOYS_HERO, '#9C7A47'),
  mkItem('by-f-02', 'boys', 'stationery-hobbies', 'Stationery and Hobbies', 'Other gift items', 'Pocket Leather Mini Journal', 349, 'A6 Dot Grid', '120 GSM fountain-pen friendly ivory pages for quick notes.', IMG_BOYS_TECH_COFFEE, '#3D3732'),
  mkItem('by-f-03', 'boys', 'stationery-hobbies', 'Stationery and Hobbies', 'Other gift items', 'Hardcover Charcoal Linen Notebook', 549, 'A5 Ruled', 'Lay-flat clothbound notebook with elastic band and bookmark.', IMG_CORPORATE, '#2E2D2C'),
  mkItem('by-f-04', 'boys', 'stationery-hobbies', 'Stationery and Hobbies', 'Other gift items', 'Undated Focus & Daily Planner', 699, '6-Month Edit', 'Goal-tracking desk planner designed for clean productivity.', IMG_CORPORATE, '#4E4A45'),
  mkItem('by-f-05', 'boys', 'stationery-hobbies', 'Stationery and Hobbies', 'Other gift items', 'Matte Black Foil Playing Cards', 399, 'Waterproof Deck', 'Premium textured poker deck presented in rigid sleeve.', IMG_BOYS_HERO, '#202022'),
  mkItem('by-f-06', 'boys', 'stationery-hobbies', 'Stationery and Hobbies', 'Other gift items', 'Compact Travel Strategy Board Game', 999, 'Wooden Set', 'Portable classic chess & checkers folding walnut box.', IMG_BOYS_TECH_COFFEE, '#6B4E33'),
  mkItem('by-f-07', 'boys', 'stationery-hobbies', 'Stationery and Hobbies', 'Other gift items', 'Curated Bestseller Paperback Book', 499, 'Fiction / Non-Fic', 'Hand-picked contemporary classic wrapped with ribbon bookmark.', IMG_CORPORATE, '#605245'),
  mkItem('by-f-08', 'boys', 'stationery-hobbies', 'Stationery and Hobbies', 'Other gift items', 'Pro Gaming Thumb Grips & Desk Kit', 799, 'RGB-Free Sleek', 'Precision controller grips, wrist rest, and braided headset hook.', IMG_BOYS_TECH_COFFEE, '#2A2C34'),
  mkItem('by-f-09', 'boys', 'stationery-hobbies', 'Stationery and Hobbies', 'Other gift items', 'All-Sport Resistance & Grip Band Set', 649, 'Carry Pouch', 'Adjustable forearm trainer and high-tension workout bands.', IMG_BOYS_TECH_COFFEE, '#34414B'),
  mkItem('by-f-10', 'boys', 'stationery-hobbies', 'Stationery and Hobbies', 'Other gift items', 'Quick-Dry Microfibre Gym Towel', 449, 'Slate Grey', 'Ultra-absorbent compact towel with snap hanging loop.', IMG_BOYS_GROOMING, '#525960'),
  mkItem('by-f-11', 'boys', 'stationery-hobbies', 'Stationery and Hobbies', 'Other gift items', 'Shaker & Jump Rope Fitness Kit', 999, 'Matte Black', 'BPA-free insulated shaker bottle paired with speed rope.', IMG_BOYS_TECH_COFFEE, '#2A2A2D'),
  mkItem('by-f-12', 'boys', 'stationery-hobbies', 'Stationery and Hobbies', 'Other gift items', 'Passport & Luggage Travel Accessory Kit', 899, 'Leather Duo', 'Slim RFID passport sleeve matched with brass luggage tag.', IMG_BOYS_TECH_COFFEE, '#5D4532'),

  // G. Personalised Gifts (10)
  mkItem('by-g-01', 'boys', 'personalised-gifts', 'Personalised Gifts', 'Personalized products', 'Customised Name Metal Keychain', 299, 'Laser Engraved', 'Brushed matte gunmetal keychain engraved with custom name.', IMG_BOYS_HERO, '#494C4F'),
  mkItem('by-g-02', 'boys', 'personalised-gifts', 'Personalised Gifts', 'Personalized products', 'Engraved Leather Bifold Wallet', 1499, 'Custom Name', 'Full-grain espresso wallet stamped in subtle antique gold.', IMG_BOYS_HERO, '#3B2B22'),
  mkItem('by-g-03', 'boys', 'personalised-gifts', 'Personalised Gifts', 'Personalized products', 'Personalised Walnut Photo Frame', 699, '6×8 Inch', 'Engraved solid wood desk frame ready for a favourite memory.', IMG_BOYS_TECH_COFFEE, '#6B4F37'),
  mkItem('by-g-04', 'boys', 'personalised-gifts', 'Personalised Gifts', 'Personalized products', 'Customised Name Espresso Mug', 549, 'Matte Black', 'Minimalist stoneware mug etched with recipient name or date.', IMG_CORPORATE, '#282625'),
  mkItem('by-g-05', 'boys', 'personalised-gifts', 'Personalised Gifts', 'Personalized products', 'Custom Initial Leather Bracelet', 649, 'Stamped Bead', 'Braided wrist cuff accented with brushed steel initial charm.', IMG_BOYS_HERO, '#523A2B'),
  mkItem('by-g-06', 'boys', 'personalised-gifts', 'Personalised Gifts', 'Personalized products', 'Personalised Foil-Stamped Notebook', 699, 'A5 Hardcover', 'Clothbound journal embossed with full name or monogram.', IMG_CORPORATE, '#35322F'),
  mkItem('by-g-07', 'boys', 'personalised-gifts', 'Personalised Gifts', 'Personalized products', 'Customised Acrylic LED Lamp', 999, 'Warm Glow USB', 'Laser-engraved walnut base lamp with custom photo or message.', IMG_BOYS_HERO, '#C8A35C'),
  mkItem('by-g-08', 'boys', 'personalised-gifts', 'Personalised Gifts', 'Personalized products', 'Hardbound Polaroid Memory Album', 849, '40 Thick Pages', 'Archival linen scrapbook with photo corners and metallic pen.', IMG_CORPORATE, '#4B443E'),
  mkItem('by-g-09', 'boys', 'personalised-gifts', 'Personalised Gifts', 'Greeting cards', 'Custom Foil Message Greeting Card', 149, 'Cotton Stock', '350 GSM heavyweight card printed with your bespoke note.', IMG_BOYS_HERO, '#EAE2D6', 'Universal'),
  mkItem('by-g-10', 'boys', 'personalised-gifts', 'Personalised Gifts', 'Personalized products', 'Personalised Keepsake Gift Box', 899, 'Monogram Lid', 'Rigid magnetic box foil-stamped with recipient initials.', IMG_BOYS_HERO, '#24211E'),

  // T. Traditional Gifting for Boys (14)
  mkItem('by-t-01', 'boys', 'traditional-gifting', 'Traditional Gifting for Boys', 'Accessories', 'Traditional Men’s Brass Kada Bracelet', 699, 'Antique Gold', 'Classic hammered heritage wrist kada finished in matte brass.', IMG_BOYS_TRADITIONAL, '#B38A47', 'Traditional'),
  mkItem('by-t-02', 'boys', 'traditional-gifting', 'Traditional Gifting for Boys', 'Accessories', 'Natural Rudraksha & Gold Bead Bracelet', 599, 'Blessed 5-Mukhi', 'Authentic Rudraksha beads strung with antique gold spacers.', IMG_BOYS_TRADITIONAL, '#6F4327', 'Traditional'),
  mkItem('by-t-03', 'boys', 'traditional-gifting', 'Traditional Gifting for Boys', 'Accessories', 'Ethnic Kurta Button & Brooch Set', 899, 'Boxed Duo', 'Handcrafted antique brass sherwani buttons and crest brooch.', IMG_BOYS_TRADITIONAL, '#9C7A47', 'Traditional'),
  mkItem('by-t-04', 'boys', 'traditional-gifting', 'Traditional Gifting for Boys', 'Accessories', 'Traditional Brocade Trim Wallet', 999, 'Gift Boxed', 'Leather bifold accented with heritage navy-gold zari lining.', IMG_TRAD_MENS, '#2A3548', 'Traditional'),
  mkItem('by-t-05', 'boys', 'traditional-gifting', 'Traditional Gifting for Boys', 'Accessories', "Men's Woven Silk Ethnic Stole", 1499, 'Ivory & Gold', 'Handloom festive shawl with subtle woven zari border.', IMG_BOYS_TRADITIONAL, '#DECBA4', 'Traditional'),
  mkItem('by-t-06', 'boys', 'traditional-gifting', 'Traditional Gifting for Boys', 'Accessories', 'Emerald Zari Silk Pocket Square', 499, 'Hand-Rolled', 'Pure silk festive pocket square with delicate gold motif.', IMG_BOYS_TRADITIONAL, '#1E4638', 'Traditional'),
  mkItem('by-t-07', 'boys', 'traditional-gifting', 'Traditional Gifting for Boys', 'Accessories', 'Antique Engraved Ethnic Cufflinks', 799, 'Brass Pair', 'Mandala-engraved circular cufflinks in velvet presentation box.', IMG_BOYS_TRADITIONAL, '#B38A47', 'Traditional'),
  mkItem('by-t-08', 'boys', 'traditional-gifting', 'Traditional Gifting for Boys', 'Perfumes', 'Oud & Sandalwood Crystal Attar Bottle', 899, '12ml Pure Oil', 'Alcohol-free artisanal Indian attar in faceted glass flacon.', IMG_BOYS_TRADITIONAL, '#C28D38', 'Traditional'),
  mkItem('by-t-09', 'boys', 'traditional-gifting', 'Traditional Gifting for Boys', 'Other gift items', 'Navy & Gold Brocade Gift Box', 999, 'Walnut Frame', 'Heirloom zari-wrapped box crafted for men’s festive gifting.', IMG_BOYS_TRADITIONAL, '#212D40', 'Traditional'),
  mkItem('by-t-10', 'boys', 'traditional-gifting', 'Traditional Gifting for Boys', 'Dry fruits', 'Brass Tin Premium Dry Fruits', 849, '300g Assorted', 'Saffron roasted almonds, cashews, and salted pistachios.', IMG_BOYS_TRADITIONAL, '#9C7240', 'Traditional'),
  mkItem('by-t-11', 'boys', 'traditional-gifting', 'Traditional Gifting for Boys', 'Snacks', 'Gold-Leaf Artisan Indian Sweets', 699, '350g Mithai', 'Handcrafted kaju katli, saffron peda, and pistachio laddoos.', IMG_BOYS_TRADITIONAL, '#D8B25C', 'Traditional'),
  mkItem('by-t-12', 'boys', 'traditional-gifting', 'Traditional Gifting for Boys', 'Candles', 'Hand-Hammered Festive Brass Diya', 449, 'Set of 2', 'Traditional heirloom oil lamps sculpted from solid brass.', IMG_BOYS_TRADITIONAL, '#B38A47', 'Traditional'),
  mkItem('by-t-13', 'boys', 'traditional-gifting', 'Traditional Gifting for Boys', 'Other gift items', 'Carved Wooden Decorative Box Accessory', 749, 'Brass Inlay', 'Ethnic keepsake catchall box suited for watches and rings.', IMG_TRAD_MENS, '#5C3D28', 'Traditional'),
  mkItem('by-t-14', 'boys', 'traditional-gifting', 'Traditional Gifting for Boys', 'Personalized products', 'Personalised Festive Foil Blessing Card', 249, 'Zari Sleeve', 'Custom-printed festive greeting tucked in brocade sleeve.', IMG_BOYS_TRADITIONAL, '#8E692C', 'Traditional'),
];

// ============================================================
// COMPLETE GIRLS INDIVIDUAL PRODUCT CATALOGUE (56 REAL ITEMS)
// ============================================================
export const GIRLS_INDIVIDUAL_PRODUCTS: AudienceProductItem[] = [
  // A. Jewellery & Korean Accessories (10)
  mkItem('gl-a-01', 'girls', 'jewellery-accessories', 'Jewellery & Korean Accessories', 'Accessories', 'Freshwater Pearl Pendant Necklace', 899, '18K Plated', 'Luminous baroque pearl drop suspended on dainty gold chain.', IMG_GIRLS_HERO, '#ECE5DA'),
  mkItem('gl-a-02', 'girls', 'jewellery-accessories', 'Jewellery & Korean Accessories', 'Accessories', 'Korean Layered Heart Chain Set', 549, 'Dual Layer', 'Trendy Seoul-inspired minimalist gold chains with micro heart.', IMG_GIRLS_HERO, '#D8BE87'),
  mkItem('gl-a-03', 'girls', 'jewellery-accessories', 'Jewellery & Korean Accessories', 'Accessories', 'Dainty Huggie Pearl Hoop Earrings', 499, 'Hypoallergenic', 'Lightweight everyday mini hoops accented with tiny faux pearls.', IMG_GIRLS_HERO, '#E5CBB0'),
  mkItem('gl-a-04', 'girls', 'jewellery-accessories', 'Jewellery & Korean Accessories', 'Accessories', 'Korean Pastel Enamel Stud Pack', 399, '6 Pairs', 'Sweet daisy, bow, and pearl studs on curated backing card.', IMG_GIRLS_HERO, '#E5C5C8'),
  mkItem('gl-a-05', 'girls', 'jewellery-accessories', 'Jewellery & Korean Accessories', 'Accessories', 'Stackable Minimalist Gold Rings', 449, 'Set of 5', 'Tarnish-resistant thin twist and solitaire band ring set.', IMG_GIRLS_HERO, '#C9A45C'),
  mkItem('gl-a-06', 'girls', 'jewellery-accessories', 'Jewellery & Korean Accessories', 'Accessories', 'Delicate Pearl & Charm Bracelet', 599, 'Adjustable', 'Gold chain bracelet dotted with blush freshwater pearls.', IMG_GIRLS_HERO, '#EAD2C7'),
  mkItem('gl-a-07', 'girls', 'jewellery-accessories', 'Jewellery & Korean Accessories', 'Accessories', 'Bow Drop Korean Statement Earrings', 499, 'Satin Finish', 'Coquette ribbon-inspired dainty earrings for brunch and dates.', IMG_GIRLS_HERO, '#D9C2BE'),
  mkItem('gl-a-08', 'girls', 'jewellery-accessories', 'Jewellery & Korean Accessories', 'Accessories', 'Antique Oxidised Silver Jhumkas', 649, '1 Pair', 'Handcrafted bell earrings with delicate ghungroo drops.', IMG_TRAD_BRIDESMAID, '#868482', 'Traditional'),
  mkItem('gl-a-09', 'girls', 'jewellery-accessories', 'Jewellery & Korean Accessories', 'Accessories', 'Rose-Gold Minimalist Wrist Watch', 2199, 'Mesh Strap', 'Slim mother-of-pearl dial watch with champagne mesh band.', IMG_GIRLS_HERO, '#D4B4A3'),
  mkItem('gl-a-10', 'girls', 'jewellery-accessories', 'Jewellery & Korean Accessories', 'Accessories', 'Aesthetic Velvet Travel Jewellery Box', 749, 'Zippered', 'Compact blush-ivory organizer for rings, hoops, and chains.', IMG_GIRLS_STATIONERY, '#E7D8D6'),

  // B. Hair Accessories & Cute Extras (8)
  mkItem('gl-b-01', 'girls', 'hair-cute-extras', 'Hair Accessories & Cute Extras', 'Accessories', 'Korean Tortoise Matte Claw Clip', 299, 'Large Hold', 'Strong-grip acrylic claw clip in cream tortoiseshell pattern.', IMG_GIRLS_HERO, '#DCCBB5'),
  mkItem('gl-b-02', 'girls', 'hair-cute-extras', 'Hair Accessories & Cute Extras', 'Accessories', 'Champagne & Rose Silk Scrunchies', 349, 'Set of 3', 'Anti-breakage pure satin scrunchies in muted boutique shades.', IMG_GIRLS_STATIONERY, '#DEC8C4'),
  mkItem('gl-b-03', 'girls', 'hair-cute-extras', 'Hair Accessories & Cute Extras', 'Accessories', 'Pearl Embellished Hairpin Trio', 299, '3 Barrette Set', 'Lustrous pearl bobby pins suited for soft half-up hairstyles.', IMG_GIRLS_STATIONERY, '#EFEAE2'),
  mkItem('gl-b-04', 'girls', 'hair-cute-extras', 'Hair Accessories & Cute Extras', 'Accessories', 'Satin Long-Tail Coquette Hair Bow', 249, 'Alligator Clip', 'Graceful ivory silk bow clip for effortless romantic styling.', IMG_GIRLS_HERO, '#F2EAE0'),
  mkItem('gl-b-05', 'girls', 'hair-cute-extras', 'Hair Accessories & Cute Extras', 'Accessories', 'Padded Velvet Knotted Headband', 399, 'Soft Fit', 'Pressure-free blush velvet headband for everyday polish.', IMG_GIRLS_STATIONERY, '#D9B6B4'),
  mkItem('gl-b-06', 'girls', 'hair-cute-extras', 'Hair Accessories & Cute Extras', 'Soft toys', 'Mini Cream Plush Bear Keychain', 349, 'Bag Charm', 'Ultra-soft miniature teddy charm with brass clasp ring.', IMG_GIRLS_STATIONERY, '#EDE1D2'),
  mkItem('gl-b-07', 'girls', 'hair-cute-extras', 'Hair Accessories & Cute Extras', 'Other gift items', 'Aesthetic Pastel Sticker Booklet', 199, '50+ Decals', 'Waterproof floral, coffee, and journal planner stickers.', IMG_GIRLS_STATIONERY, '#E7D1D1'),
  mkItem('gl-b-08', 'girls', 'hair-cute-extras', 'Hair Accessories & Cute Extras', 'Accessories', 'Vintage Brass Pocket Mirror Compact', 449, 'Dual Mirror', 'Engraved botanical hinged compact tucked in suede pouch.', IMG_GIRLS_STATIONERY, '#C9A45C'),

  // C. Beauty and Skincare (10)
  mkItem('gl-c-01', 'girls', 'beauty-skincare', 'Beauty and Skincare', 'Skincare products', 'Tinted Glass Rose Lip Gloss', 449, '8ml Wand', 'Non-sticky peptide gloss delivering sheer petal shine.', IMG_GIRLS_HERO, '#D69FA1'),
  mkItem('gl-c-02', 'girls', 'beauty-skincare', 'Beauty and Skincare', 'Skincare products', 'Botanical Glow Facial Serum', 999, '30ml Dropper', 'Cold-pressed rosehip, neroli, and squalane radiance oil.', IMG_SKINCARE, '#C89B62'),
  mkItem('gl-c-03', 'girls', 'beauty-skincare', 'Beauty and Skincare', 'Skincare products', 'Damask Rose Hydrating Face Mist', 499, '100ml Glass', 'Cooling organic rose water spritz to refresh makeup or skin.', IMG_SKINCARE, '#EACFD0'),
  mkItem('gl-c-04', 'girls', 'beauty-skincare', 'Beauty and Skincare', 'Skincare products', 'Korean Sheet Mask Ritual Trio', 449, 'Pack of 3', 'Soothing snail-free hyaluronic, centella, and rose masks.', IMG_SKINCARE, '#DCE4DC'),
  mkItem('gl-c-05', 'girls', 'beauty-skincare', 'Beauty and Skincare', 'Skincare products', 'Whipped Shea & Jasmine Hand Cream Trio', 599, '3 × 30ml', 'Silky pocket creams in rose, vanilla bean, and neroli.', IMG_SKINCARE, '#EEE4D8'),
  mkItem('gl-c-06', 'girls', 'beauty-skincare', 'Beauty and Skincare', 'Skincare products', 'Velvet Rose Body Butter Jar', 699, '150g Glass', 'Rich botanical body soufflé leaving subtle luminous sheen.', IMG_SKINCARE, '#E8CFCF'),
  mkItem('gl-c-07', 'girls', 'beauty-skincare', 'Beauty and Skincare', 'Skincare products', 'Natural Jade Facial Roller & Gua Sha', 799, 'Gift Boxed', 'Sculpting beauty stones for calming evening skincare rituals.', IMG_SKINCARE, '#9DB39B'),
  mkItem('gl-c-08', 'girls', 'beauty-skincare', 'Beauty and Skincare', 'Skincare products', 'Soft-Focus Cream Blush Compact', 549, 'Dusty Peach', 'Buildable velvety cheek & lip tint with built-in mirror.', IMG_GIRLS_HERO, '#DFB1A8'),
  mkItem('gl-c-09', 'girls', 'beauty-skincare', 'Beauty and Skincare', 'Skincare products', 'Pastel Breathable Nail Enamel Trio', 499, '3 Shades', 'Nude ivory, dusty rose, and champagne shimmer nail polish.', IMG_BIRTHDAY, '#E8C8C4'),
  mkItem('gl-c-10', 'girls', 'beauty-skincare', 'Beauty and Skincare', 'Perfumes', 'Wild Rose & Bergamot Mini Parfum', 799, '20ml Atomiser', 'Airy floral eau de parfum crafted for daily elegance.', IMG_BIRTHDAY, '#D8B4A6'),

  // D. Fashion and Bags (6)
  mkItem('gl-d-01', 'girls', 'fashion-lifestyle', 'Fashion and Bags', 'Accessories', 'Minimalist Cream Mini Shoulder Bag', 1499, 'Vegan Leather', 'Structured baguette silhouette with gold buckle strap.', IMG_GIRLS_HERO, '#EDE5DA'),
  mkItem('gl-d-02', 'girls', 'fashion-lifestyle', 'Fashion and Bags', 'Accessories', 'Quilted Cotton Vanity Pouch', 649, 'Floral Block', 'Soft structured makeup and skincare zipper pouch.', IMG_GIRLS_STATIONERY, '#E7D8D8'),
  mkItem('gl-d-03', 'girls', 'fashion-lifestyle', 'Fashion and Bags', 'Accessories', 'Printed Mulberry Silk Neck Scarf', 699, '70×70 cm', 'Versatile champagne-ivory scarf for bag handles or hair.', IMG_SIGNATURE, '#DEC9AF'),
  mkItem('gl-d-04', 'girls', 'fashion-lifestyle', 'Fashion and Bags', 'Accessories', 'Blush Mulberry Silk Sleep Mask', 799, '22-Momme', 'Skin-gentle pure silk mask tucked inside travel pouch.', IMG_GIRLS_HERO, '#E7C4C0'),
  mkItem('gl-d-05', 'girls', 'fashion-lifestyle', 'Fashion and Bags', 'Accessories', 'Retro Champagne Tinted Sunglasses', 999, 'UV400 Case', 'Delicate cream-acetate sunglasses with soft gold arms.', IMG_GIRLS_HERO, '#D8C7B2'),
  mkItem('gl-d-06', 'girls', 'fashion-lifestyle', 'Fashion and Bags', 'Accessories', 'Cozy Ribbed Ruffle Ankle Socks', 399, 'Pack of 3', 'Soft pastel cream, blush, and oat cotton socks.', IMG_GIRLS_STATIONERY, '#EFE2DE'),

  // E. Stationery, Books & Coffee Treats (8)
  mkItem('gl-e-01', 'girls', 'stationery-hobbies', 'Stationery, Books & Coffee Treats', 'Other gift items', 'Linen-Bound Pastel Aesthetic Planner', 699, 'Undated A5', 'Foil-stamped weekly planner with ribbon marker and pocket.', IMG_GIRLS_STATIONERY, '#E9CFD0'),
  mkItem('gl-e-02', 'girls', 'stationery-hobbies', 'Stationery, Books & Coffee Treats', 'Accessories', 'Champagne Gold Gel Pen Trio', 399, '0.5mm Fine', 'Smooth-glide weighted metal pens in keepsake tray.', IMG_GIRLS_STATIONERY, '#C9A45C'),
  mkItem('gl-e-03', 'girls', 'stationery-hobbies', 'Stationery, Books & Coffee Treats', 'Other gift items', 'Brass Wax Seal Stamp & Beads Kit', 799, 'Botanical Crest', 'Mini wax melting spoon, wooden stamp, and pastel wax pearls.', IMG_GIRLS_STATIONERY, '#B38A47'),
  mkItem('gl-e-04', 'girls', 'stationery-hobbies', 'Stationery, Books & Coffee Treats', 'Other gift items', 'Matte Cream Gold-Rim Ceramic Mug', 499, '320ml Latte', 'Minimalist stoneware teacup with hand-painted gold rim.', IMG_GIRLS_STATIONERY, '#EDE5DA'),
  mkItem('gl-e-05', 'girls', 'stationery-hobbies', 'Stationery, Books & Coffee Treats', 'Snacks', 'Artisan French Macarons Box', 549, 'Box of 6', 'Rose, pistachio, lavender, and vanilla almond macarons.', IMG_GIRLS_HERO, '#EBCFD2'),
  mkItem('gl-e-06', 'girls', 'stationery-hobbies', 'Stationery, Books & Coffee Treats', 'Chocolates', 'Raspberry & Rose Dark Truffles', 599, 'Box of 9', 'Silky ganache bonbons dusted with freeze-dried berries.', IMG_CHOCOLATE, '#B87279'),
  mkItem('gl-e-07', 'girls', 'stationery-hobbies', 'Stationery, Books & Coffee Treats', 'Other gift items', 'Organic Chamomile & Rose Loose Tea', 449, '75g Tin', 'Whole-blossom calming herbal infusion for cosy evenings.', IMG_SKINCARE, '#8B9A83'),
  mkItem('gl-e-08', 'girls', 'stationery-hobbies', 'Stationery, Books & Coffee Treats', 'Other gift items', 'Pocket Cream Linen Journal', 349, 'A6 Blank', 'Tactile mini notebook ideal for affirmations and sketches.', IMG_GIRLS_HERO, '#EAE2D6'),

  // F. Personalised Gifts (6)
  mkItem('gl-f-01', 'girls', 'personalised-gifts', 'Personalised Gifts', 'Personalized products', 'Engraved Gold Initial Pendant', 799, 'Custom Letter', 'Delicate brushed medallion chain stamped with her initial.', IMG_GIRLS_HERO, '#D8B978'),
  mkItem('gl-f-02', 'girls', 'personalised-gifts', 'Personalised Gifts', 'Personalized products', 'Monogrammed Mini Jewellery Case', 899, 'Gold Foil Name', 'Soft velvet travel box embossed with custom name.', IMG_GIRLS_STATIONERY, '#E8CFCF'),
  mkItem('gl-f-03', 'girls', 'personalised-gifts', 'Personalised Gifts', 'Personalized products', 'Custom Name Ceramic Coffee Mug', 549, 'Custom Print', 'Calligraphy-lettered latte mug gift-boxed with satin bow.', IMG_GIRLS_STATIONERY, '#EFE8DF'),
  mkItem('gl-f-04', 'girls', 'personalised-gifts', 'Personalised Gifts', 'Personalized products', 'Polaroid Aesthetic Memory Album', 849, '40 Thick Pages', 'Cream linen keepsake scrapbook with gold sticker corners.', IMG_GIRLS_STATIONERY, '#EADBD8'),
  mkItem('gl-f-05', 'girls', 'personalised-gifts', 'Personalised Gifts', 'Personalized products', 'Personalised Warm-Glow LED Lamp', 999, 'Acrylic + Wood', 'Custom name & date night lamp with soft amber glow.', IMG_SIGNATURE, '#DEC288'),
  mkItem('gl-f-06', 'girls', 'personalised-gifts', 'Personalised Gifts', 'Greeting cards', 'Custom Foil Keepsake Message Card', 149, 'Cotton Stock', '350 GSM heavyweight card sealed with champagne wax.', IMG_GIRLS_HERO, '#EFEAE0', 'Universal'),

  // T. Traditional Indian for Girls (8)
  mkItem('gl-t-01', 'girls', 'traditional-gifting', 'Traditional Indian for Girls', 'Accessories', 'Kundan Statement Choker Necklace', 1699, 'Gift Boxed', 'Handcrafted heritage Kundan stonework in antique gold.', IMG_TRAD_JEWELLERY, '#C59A45', 'Traditional'),
  mkItem('gl-t-02', 'girls', 'traditional-gifting', 'Traditional Indian for Girls', 'Accessories', 'Pearl-Drop Chandbali Earrings', 999, '1 Pair', 'Crescent Kundan & pearl festive chandbalis in velvet box.', IMG_TRAD_JEWELLERY, '#D8BE87', 'Traditional'),
  mkItem('gl-t-03', 'girls', 'traditional-gifting', 'Traditional Indian for Girls', 'Accessories', 'Hand-Embroidered Silk Potli Bag', 999, 'Pearl Tassel', 'Zari-stitched magenta silk drawstring bag for weddings.', IMG_TRAD_BRIDESMAID, '#8C1D40', 'Traditional'),
  mkItem('gl-t-04', 'girls', 'traditional-gifting', 'Traditional Indian for Girls', 'Accessories', 'Festive Mirror & Pearl Bangles', 599, 'Set of 6', 'Stackable antique gold bangles for ethnic celebrations.', IMG_TRAD_JEWELLERY, '#B38A47', 'Traditional'),
  mkItem('gl-t-05', 'girls', 'traditional-gifting', 'Traditional Indian for Girls', 'Accessories', 'Heritage Velvet Bindi Booklet', 249, '12 Designs', 'Curated maroon, gold, and pearl festive bindi collection.', IMG_TRAD_JEWELLERY, '#6E2631', 'Traditional'),
  mkItem('gl-t-06', 'girls', 'traditional-gifting', 'Traditional Indian for Girls', 'Other gift items', 'Gold-Foil Organic Mehendi Cones', 299, 'Set of 3', 'Fresh natural henna cones wrapped for wedding rituals.', IMG_TRAD_BRIDESMAID, '#5E4B28', 'Traditional'),
  mkItem('gl-t-07', 'girls', 'traditional-gifting', 'Traditional Indian for Girls', 'Perfumes', 'Mini Damask Rose Crystal Attar', 699, '12ml Pure Oil', 'Alcohol-free floral rose attar in heirloom glass bottle.', IMG_TRAD_BRIDESMAID, '#C28D38', 'Traditional'),
  mkItem('gl-t-08', 'girls', 'traditional-gifting', 'Traditional Indian for Girls', 'Candles', 'Brass Lotus Diya & Sandalwood Candle', 549, 'Festive Duo', 'Etched lotus tea-light diya paired with scented candle.', IMG_TRAD_DIWALI, '#C89232', 'Traditional'),
];

// Helper to create ready-made hampers cleanly in INR
function mkHamper(
  id: string,
  audience: 'boys' | 'girls',
  name: string,
  hamperTheme: string,
  subtitle: string,
  description: string,
  priceINR: number,
  image: string,
  includes: string[],
  occasions: string[],
  styleTags: HamperProduct['styleTags'],
  category: HamperProduct['category'],
  options?: {
    isTraditional?: boolean;
    traditionalBoysSubcollection?: BoysTraditionalSubcollection;
    traditionalSubcollection?: HamperProduct['traditionalSubcollection'];
    tag?: HamperProduct['tag'];
    popularity?: number;
  }
): HamperProduct {
  return {
    id,
    name,
    subtitle,
    description,
    category,
    occasions,
    price: priceINR,
    priceINR,
    image,
    includes,
    tag: options?.tag,
    popularity: options?.popularity ?? 92,
    inStock: true,
    personalizable: true,
    styleCollection: options?.isTraditional
      ? 'traditional-indian'
      : styleTags.includes('Luxury')
      ? 'luxury'
      : styleTags.includes('Minimalist')
      ? 'minimalist'
      : styleTags.includes('Personalised')
      ? 'personalised'
      : styleTags.includes('Cute & Aesthetic')
      ? 'cute-coquette'
      : 'modern-aesthetic',
    styleTags,
    recipient: [audience === 'boys' ? 'him' : 'her'],
    audience,
    hamperTheme,
    isTraditional: options?.isTraditional,
    traditionalBoysSubcollection: options?.traditionalBoysSubcollection,
    traditionalSubcollection: options?.traditionalSubcollection,
  };
}

// ============================================================
// 16 BOYS READY-MADE HAMPER COLLECTIONS
// ============================================================
export const BOYS_READY_MADE_HAMPERS: HamperProduct[] = [
  mkHamper(
    'bh-gentleman',
    'boys',
    'Gentleman Hamper',
    'Gentleman',
    'Leather wallet · Silk tie set · Brass cufflinks · Woody cologne',
    'Tailored for timeless elegance with a full-grain black wallet, silk tie & pocket square duo, knurled brass cufflinks, rollerball pen, and cedar vetiver mini perfume.',
    3499,
    IMG_BOYS_HERO,
    [
      'Full-Grain Black Leather Wallet',
      'Silk Tie & Pocket Square Set',
      'Knurled Brass Cufflinks Pair',
      'Cedar & Vetiver Mini Perfume',
      'Weighted Brushed Brass Roller Pen',
      'Personalised Keepsake Gift Box',
    ],
    ['Birthday', 'Anniversary', 'Corporate'],
    ['Luxury', 'Modern'],
    'Luxury Hampers',
    { tag: 'Featured', popularity: 98 }
  ),
  mkHamper(
    'bh-black-luxury',
    'boys',
    'Black Luxury Hamper',
    'Black Luxury',
    'Obsidian watch · Reserve perfume · Onyx bracelet · Dark chocolate',
    'Our flagship matte-black presentation box pairing an analog steel watch, luxury woody cologne, lava onyx bracelet, single-origin dark chocolate, and engraved keychain.',
    4899,
    IMG_BOYS_HERO,
    [
      'Obsidian Minimalist Analog Watch',
      'Noir Oud Pocket Perfume Atomiser',
      'Lava & Matte Onyx Beaded Bracelet',
      'Single-Origin Dark Chocolate Trio',
      'Customised Name Metal Keychain',
      'Obsidian Rigid Keepsake Box',
    ],
    ['Birthday', 'Anniversary', 'Milestone'],
    ['Luxury', 'Modern'],
    'Luxury Hampers',
    { tag: 'Best Seller', popularity: 99 }
  ),
  mkHamper(
    'bh-minimalist',
    'boys',
    'Minimalist Boy Hamper',
    'Minimalist Boy',
    'Steel chain · Slim card holder · Mini journal · Matte mug',
    'Restrained, purposeful essentials featuring a brushed stainless steel curb chain, slim leather card holder, pocket dot-grid journal, and matte ceramic mug.',
    2199,
    IMG_CORPORATE,
    [
      'Stainless Steel Curb Chain',
      'Brushed Leather Card Holder',
      'Pocket Leather Mini Journal',
      'Personalised Matte Ceramic Mug',
      'Custom Foil Message Greeting Card',
    ],
    ['Birthday', 'Thank You'],
    ['Minimalist', 'Modern'],
    'Customized Hampers',
    { popularity: 91 }
  ),
  mkHamper(
    'bh-grooming',
    'boys',
    'Grooming Essentials Hamper',
    'Grooming Essentials',
    'Beard oil · Charcoal face wash · SPF 50 · Styling wax · Towel',
    'A sharp daily grooming suite curated with argan beard oil, deep charcoal cleanser, oil-free moisturiser, matte SPF 50, strong-hold hair wax, and quick-dry towel.',
    2599,
    IMG_BOYS_GROOMING,
    [
      'Cold-Pressed Argan & Cedar Beard Oil',
      'Activated Charcoal & Mint Face Wash',
      'Matte Oil-Free Daily Moisturiser',
      'Invisible Matte SPF 50 Sunscreen',
      'Strong Hold Matte Hair Wax',
      'Quick-Dry Microfibre Gym Towel',
    ],
    ['Birthday', 'Valentine', 'Thank You'],
    ['Modern', 'Minimalist'],
    'Beauty and Skincare Hampers',
    { tag: 'Best Seller', popularity: 96 }
  ),
  mkHamper(
    'bh-perfume',
    'boys',
    'Perfume Lover Hamper',
    'Perfume Lover',
    '3-piece Reserve set · Noir atomiser · Botanical deodorant',
    'An aromatic wardrobe built for fragrance collectors with our 3-bottle Reserve Eau de Parfum trio, sleek pocket atomiser, fresh deodorant mist, and brass valet keychain.',
    2999,
    IMG_BOYS_GROOMING,
    [
      'Reserve Luxury Perfume Discovery Set',
      'Noir Oud Pocket Perfume Atomiser',
      'Cedar & Vetiver Mini Perfume',
      'Fresh Botanical Mineral Deodorant',
      'Metal & Leather Valet Keychain',
    ],
    ['Birthday', 'Anniversary', 'Valentine'],
    ['Luxury', 'Modern'],
    'Luxury Hampers',
    { tag: 'Featured', popularity: 95 }
  ),
  mkHamper(
    'bh-coffee',
    'boys',
    'Coffee Lover Hamper',
    'Coffee Lover',
    'Arabica roast tin · Pour-over sachets · Travel mug · Brownies',
    'Built around rich morning rituals—single-estate Arabica ground coffee, drip sachets, insulated matte travel mug, walnut brownies, cookies, and dark chocolate.',
    2299,
    IMG_BOYS_TECH_COFFEE,
    [
      'Single-Estate Arabica Coffee Tin',
      'Artisan Pour-Over Coffee Sachets',
      'Obsidian Insulated Travel Mug',
      'Fudgy Hazelnut Walnut Brownies',
      'Sea-Salt Espresso Chunk Cookies',
      'Belgian Dark Hot Chocolate Mix',
    ],
    ['Birthday', 'Corporate', 'Thank You'],
    ['Modern', 'Minimalist'],
    'Chocolate Hampers',
    { tag: 'Best Seller', popularity: 97 }
  ),
  mkHamper(
    'bh-tech',
    'boys',
    'Tech Lover Hamper',
    'Tech Lover',
    'Aluminum phone stand · Leather cable roll · 65W cable · Mouse pad',
    'Refined desk upgrades crafted for modern creators with a brushed aluminum stand, espresso leather cable organiser, braided fast-charge cable, earbud case, and felt desk mat.',
    2699,
    IMG_BOYS_TECH_COFFEE,
    [
      'Brushed Aluminum Phone Stand',
      'Espresso Leather Cable Organiser',
      'Braided 65W Fast Charging Cable',
      'Matte Silicone Earbud Case & Clip',
      'Wool-Felt Minimalist Mouse Pad',
      'Curated Vinyl Laptop Sticker Pack',
    ],
    ['Birthday', 'Corporate', 'Thank You'],
    ['Modern', 'Minimalist'],
    'Customized Hampers',
    { tag: 'New Arrival', popularity: 94 }
  ),
  mkHamper(
    'bh-gamer',
    'boys',
    'Gamer Hamper',
    'Gamer',
    'Controller grip kit · Matte sipper · Snack box · Playing cards',
    'Level up late-night sessions with our pro thumb-grip desk kit, matte vacuum sipper, gourmet savoury snack box, walnut brownies, waterproof black playing cards, and LED lamp.',
    2899,
    IMG_BOYS_TECH_COFFEE,
    [
      'Pro Gaming Thumb Grips & Desk Kit',
      'Matte Steel Vacuum Sipper Bottle',
      'Gourmet Savoury Snack Box',
      'Retro Artisan Candy & Dragee Box',
      'Matte Black Foil Playing Cards',
      'Customised Acrylic LED Lamp',
    ],
    ['Birthday', 'Best Friend'],
    ['Modern', 'Personalised'],
    'Birthday Hampers',
    { tag: 'New Arrival', popularity: 93 }
  ),
  mkHamper(
    'bh-fitness',
    'boys',
    'Fitness Enthusiast Hamper',
    'Fitness Enthusiast',
    'Duffel gym bag · Vacuum sipper · Shaker kit · Towel · SPF 50',
    'Thoughtful active essentials packed with a speed-rope shaker kit, insulated 750ml sipper, microfibre gym towel, resistance bands, bamboo socks, and botanical deodorant.',
    3299,
    IMG_BOYS_TECH_COFFEE,
    [
      'Weekender Duffel Gym Bag',
      'Shaker & Jump Rope Fitness Kit',
      'Matte Steel Vacuum Sipper Bottle',
      'Quick-Dry Microfibre Gym Towel',
      'All-Sport Resistance & Grip Band Set',
      'Bamboo Cushion Premium Socks',
    ],
    ['Birthday', 'Thank You'],
    ['Modern', 'Minimalist'],
    'Birthday Hampers',
    { popularity: 90 }
  ),
  mkHamper(
    'bh-book-lover',
    'boys',
    'Book Lover Hamper',
    'Book Lover',
    'Bestseller book · Linen notebook · Brass pen · Hot chocolate · Mug',
    'Quiet weekend comfort pairing a hand-picked paperback, clothbound A5 notebook, weighted brass roller pen, Belgian hot chocolate tin, and personalised ceramic mug.',
    1999,
    IMG_CORPORATE,
    [
      'Curated Bestseller Paperback Book',
      'Hardcover Charcoal Linen Notebook',
      'Weighted Brushed Brass Roller Pen',
      'Belgian Dark Hot Chocolate Mix',
      'Personalised Matte Ceramic Mug',
      'Custom Foil Message Greeting Card',
    ],
    ['Birthday', 'Thank You'],
    ['Minimalist', 'Personalised'],
    'Customized Hampers',
    { popularity: 89 }
  ),
  mkHamper(
    'bh-traveller',
    'boys',
    'Traveller Hamper',
    'Traveller',
    'Leather dopp pouch · Passport kit · Travel mug · Cap · Sunglasses',
    'Made for spontaneous escapes with a waterproof leather toiletry pouch, passport sleeve & luggage tag duo, insulated travel mug, twill baseball cap, and polarised sunglasses.',
    3499,
    IMG_BOYS_TECH_COFFEE,
    [
      'Leather Dopp Travel Pouch',
      'Passport & Luggage Travel Accessory Kit',
      'Obsidian Insulated Travel Mug',
      'Minimalist Twill Baseball Cap',
      'Polarised Wayfarer Sunglasses',
      'Artisan Pour-Over Coffee Sachets',
    ],
    ['Birthday', 'Anniversary'],
    ['Modern', 'Luxury'],
    'Luxury Hampers',
    { popularity: 92 }
  ),
  mkHamper(
    'bh-birthday',
    'boys',
    'Birthday Surprise Hamper',
    'Birthday Surprise',
    'Custom LED lamp · Chocolates · Beaded bracelet · Perfume · Mug',
    'Celebrate his day in style with a personalised acrylic LED lamp, dark chocolate trio, lava onyx bracelet, woody mini perfume, cookies, and custom greeting card.',
    2499,
    IMG_BOYS_HERO,
    [
      'Customised Acrylic LED Lamp',
      'Single-Origin Dark Chocolate Trio',
      'Lava & Matte Onyx Beaded Bracelet',
      'Cedar & Vetiver Mini Perfume',
      'Sea-Salt Espresso Chunk Cookies',
      'Custom Foil Message Greeting Card',
    ],
    ['Birthday'],
    ['Personalised', 'Modern', 'Festive'],
    'Birthday Hampers',
    { tag: 'Best Seller', popularity: 97 }
  ),
  mkHamper(
    'bh-best-friend',
    'boys',
    'Best Friend Hamper',
    'Best Friend',
    'Playing cards · Snack box · Travel mug · Keychain · Cookies',
    'Effortless good vibes featuring waterproof matte black cards, gourmet savoury snacks, retro candy tin, insulated commute mug, custom name keychain, and brownies.',
    1899,
    IMG_CHOCOLATE,
    [
      'Matte Black Foil Playing Cards',
      'Gourmet Savoury Snack Box',
      'Retro Artisan Candy & Dragee Box',
      'Obsidian Insulated Travel Mug',
      'Customised Name Metal Keychain',
      'Fudgy Hazelnut Walnut Brownies',
    ],
    ['Birthday', 'Thank You'],
    ['Modern', 'Personalised'],
    'Thank You Hampers',
    { popularity: 93 }
  ),
  mkHamper(
    'bh-boyfriend',
    'boys',
    'Boyfriend Hamper',
    'Boyfriend',
    'Couple bracelets · Engraved wallet · Memory album · Perfume · Truffles',
    'Romantic yet understated gifting uniting matching couple bracelets, an engraved leather wallet, polaroid memory album, oud pocket perfume, and dark chocolate trio.',
    3199,
    IMG_BOYS_HERO,
    [
      'Minimalist Couple Magnet Bracelets',
      'Engraved Leather Bifold Wallet',
      'Hardbound Polaroid Memory Album',
      'Noir Oud Pocket Perfume Atomiser',
      'Single-Origin Dark Chocolate Trio',
      'Custom Foil Message Greeting Card',
    ],
    ['Valentine', 'Anniversary', 'Birthday'],
    ['Personalised', 'Luxury'],
    "Valentine's Day Hampers",
    { tag: 'Featured', popularity: 96 }
  ),
  mkHamper(
    'bh-anniversary',
    'boys',
    'Anniversary Hamper',
    'Anniversary',
    'Silver chain · Photo frame · Luxury perfume · Brass pen · Chocolates',
    'Heirloom anniversary keepsake pairing a 925 sterling silver box chain, personalised walnut photo frame, Reserve perfume discovery set, and single-origin chocolates.',
    3999,
    IMG_BOYS_HERO,
    [
      'Sterling Silver Box Chain',
      'Personalised Walnut Photo Frame',
      'Reserve Luxury Perfume Discovery Set',
      'Weighted Brushed Brass Roller Pen',
      'Single-Origin Dark Chocolate Trio',
      'Personalised Keepsake Gift Box',
    ],
    ['Anniversary', 'Valentine'],
    ['Luxury', 'Personalised'],
    'Anniversary Hampers',
    { popularity: 94 }
  ),
  mkHamper(
    'bh-brother',
    'boys',
    'Brother Hamper',
    'Brother',
    'Leather bracelet · Card holder · Beard oil · Crew socks · Snack box',
    'A versatile crowd-pleaser for your brother featuring braided leather cuff, slim card holder, cedar beard oil, geometric crew socks, savoury snacks, and custom mug.',
    2199,
    IMG_BOYS_GROOMING,
    [
      'Braided Espresso Leather Bracelet',
      'Brushed Leather Card Holder',
      'Cold-Pressed Argan & Cedar Beard Oil',
      'Stylish Geometric Crew Socks',
      'Gourmet Savoury Snack Box',
      'Customised Name Espresso Mug',
    ],
    ['Birthday', 'Festival', 'Thank You'],
    ['Modern', 'Personalised'],
    'Birthday Hampers',
    { popularity: 92 }
  ),
];

// ============================================================
// 6 TRADITIONAL BOYS READY-MADE HAMPER COLLECTIONS
// ============================================================
export const BOYS_TRADITIONAL_HAMPERS: HamperProduct[] = [
  mkHamper(
    'bth-rakhi',
    'boys',
    'Rakhi Heritage Brother Keepsake Box',
    'Rakhi Gifting',
    'Rudraksha bracelet · Brass tin dry fruits · Mithai · Mini attar',
    'Celebrate Raksha Bandhan with an authentic Rudraksha & antique gold bead bracelet, crystal oud attar, brass dry fruit tin, gold-leaf Indian sweets, and personalised blessing card.',
    1899,
    IMG_BOYS_TRADITIONAL,
    [
      'Natural Rudraksha & Gold Bead Bracelet',
      'Oud & Sandalwood Crystal Attar Bottle',
      'Brass Tin Premium Dry Fruits',
      'Gold-Leaf Artisan Indian Sweets',
      'Personalised Festive Foil Blessing Card',
    ],
    ['Festival', 'Thank You'],
    ['Traditional', 'Festive', 'Personalised'],
    'Festival Hampers',
    { isTraditional: true, traditionalBoysSubcollection: 'Rakhi gifting', tag: 'Best Seller', popularity: 96 }
  ),
  mkHamper(
    'bth-diwali',
    'boys',
    'Diwali Nawab Festive Trunk',
    'Diwali Gifting',
    'Walnut brocade box · Brass diyas · Dry fruits · Mithai · Cufflinks',
    'A refined Diwali hamper for him combining hammered brass diyas, gold-leaf mithai, saffron dry fruit brass jar, antique engraved cufflinks, and emerald silk pocket square.',
    2799,
    IMG_BOYS_TRADITIONAL,
    [
      'Navy & Gold Brocade Gift Box',
      'Hand-Hammered Festive Brass Diya',
      'Brass Tin Premium Dry Fruits',
      'Gold-Leaf Artisan Indian Sweets',
      'Antique Engraved Ethnic Cufflinks',
      'Emerald Zari Silk Pocket Square',
    ],
    ['Festival', 'Corporate'],
    ['Traditional', 'Festive', 'Luxury'],
    'Festival Hampers',
    { isTraditional: true, traditionalBoysSubcollection: 'Diwali gifting', tag: 'Featured', popularity: 97 }
  ),
  mkHamper(
    'bth-wedding',
    'boys',
    'Signature Groom & Wedding Heritage Suite',
    'Wedding Gifting',
    'Woven silk stole · Brooch set · Crystal attar · Brocade wallet',
    'Heirloom wedding gifting tailored for groomsmen and grooms featuring an ivory-gold woven silk stole, brass kurta brooch set, faceted oud attar, and traditional brocade wallet.',
    3999,
    IMG_TRAD_MENS,
    [
      "Men's Woven Silk Ethnic Stole",
      'Ethnic Kurta Button & Brooch Set',
      'Oud & Sandalwood Crystal Attar Bottle',
      'Traditional Brocade Trim Wallet',
      'Navy & Gold Brocade Gift Box',
    ],
    ['Wedding', 'Festival'],
    ['Traditional', 'Luxury'],
    'Wedding Hampers',
    { isTraditional: true, traditionalBoysSubcollection: 'Wedding gifting', tag: 'Featured', popularity: 95 }
  ),
  mkHamper(
    'bth-engagement',
    'boys',
    'Shagun Engagement Gentleman Chest',
    'Engagement Gifting',
    'Brass kada · Silk pocket square · Cufflinks · Attar · Mithai',
    'Mark an engagement milestone with a heritage brass kada bracelet, antique engraved cufflinks, emerald silk pocket square, crystal attar bottle, and artisan Indian sweets.',
    3199,
    IMG_BOYS_TRADITIONAL,
    [
      'Traditional Men’s Brass Kada Bracelet',
      'Antique Engraved Ethnic Cufflinks',
      'Emerald Zari Silk Pocket Square',
      'Oud & Sandalwood Crystal Attar Bottle',
      'Gold-Leaf Artisan Indian Sweets',
    ],
    ['Wedding', 'Anniversary'],
    ['Traditional', 'Luxury', 'Festive'],
    'Wedding Hampers',
    { isTraditional: true, traditionalBoysSubcollection: 'Engagement gifting', popularity: 92 }
  ),
  mkHamper(
    'bth-festive',
    'boys',
    'Grand Festive Attar & Dry Fruit Box',
    'Festive Gifting',
    'Walnut chest · Dry fruits · Mithai · Carved keepsake box · Diya',
    'Classic multi-festival gifting crafted for fathers, brothers, and hosts with brass-inlaid ethnic keepsake box, saffron dry fruits, mithai, brass diya, and pure attar.',
    2299,
    IMG_TRAD_MENS,
    [
      'Carved Wooden Decorative Box Accessory',
      'Brass Tin Premium Dry Fruits',
      'Gold-Leaf Artisan Indian Sweets',
      'Hand-Hammered Festive Brass Diya',
      'Oud & Sandalwood Crystal Attar Bottle',
    ],
    ['Festival', 'Corporate', 'Thank You'],
    ['Traditional', 'Festive'],
    'Festival Hampers',
    { isTraditional: true, traditionalBoysSubcollection: 'Festive gifting', popularity: 93 }
  ),
  mkHamper(
    'bth-trad-birthday',
    'boys',
    'Traditional Birthday Heritage Hamper',
    'Traditional Birthday',
    'Rudraksha bracelet · Brocade wallet · Dry fruits · Blessing card',
    'Blend warmth and blessing on his birthday with a traditional men’s kada or Rudraksha bracelet, brocade leather wallet, oud attar, dry fruit tin, and zari greeting sleeve.',
    2499,
    IMG_BOYS_TRADITIONAL,
    [
      'Natural Rudraksha & Gold Bead Bracelet',
      'Traditional Brocade Trim Wallet',
      'Oud & Sandalwood Crystal Attar Bottle',
      'Brass Tin Premium Dry Fruits',
      'Personalised Festive Foil Blessing Card',
    ],
    ['Birthday', 'Festival'],
    ['Traditional', 'Personalised'],
    'Birthday Hampers',
    { isTraditional: true, traditionalBoysSubcollection: 'Traditional birthday hampers', popularity: 91 }
  ),
];

// ============================================================
// 16 GIRLS READY-MADE HAMPER COLLECTIONS (EQUAL WEIGHT & QUALITY)
// ============================================================
export const GIRLS_READY_MADE_HAMPERS: HamperProduct[] = [
  mkHamper(
    'gh-korean-aesthetic',
    'girls',
    'Seoul Chic Korean Aesthetic Hamper',
    'Korean Aesthetic',
    'Pearl necklace · Tortoise claw clip · Rose lip gloss · Silk mask',
    'Inspired by calm Korean boutique aesthetics featuring a freshwater pearl pendant, cream tortoise claw clip, tinted peptide lip gloss, blush silk sleep mask, and pastel macarons.',
    2699,
    IMG_GIRLS_HERO,
    [
      'Freshwater Pearl Pendant Necklace',
      'Korean Tortoise Matte Claw Clip',
      'Tinted Glass Rose Lip Gloss',
      'Blush Mulberry Silk Sleep Mask',
      'Artisan French Macarons Box',
      'Pocket Cream Linen Journal',
    ],
    ['Birthday', 'Valentine', 'Thank You'],
    ['Cute & Aesthetic', 'Modern'],
    'Birthday Hampers',
    { tag: 'Best Seller', popularity: 99 }
  ),
  mkHamper(
    'gh-skincare-sanctuary',
    'girls',
    'Botanical Skincare Sanctuary Box',
    'Skincare Lover',
    'Glow serum · Rose mist · Sheet masks · Jade roller · Body butter',
    'A restorative spa evening tucked inside an ivory linen box with botanical glow serum, Damascus rose mist, Korean sheet mask trio, jade roller set, and velvet body butter.',
    2999,
    IMG_SKINCARE,
    [
      'Botanical Glow Facial Serum',
      'Damask Rose Hydrating Face Mist',
      'Korean Sheet Mask Ritual Trio',
      'Natural Jade Facial Roller & Gua Sha',
      'Velvet Rose Body Butter Jar',
    ],
    ['Birthday', 'Thank You', 'Baby Shower'],
    ['Minimalist', 'Modern'],
    'Beauty and Skincare Hampers',
    { tag: 'Featured', popularity: 97 }
  ),
  mkHamper(
    'gh-coquette-bow',
    'girls',
    'Cute & Coquette Ribbon Hamper',
    'Cute & Coquette',
    'Satin hair bow · Silk scrunchies · Plush keychain · Macarons',
    'Soft, charming everyday treats pairing a long-tail satin bow clip, champagne silk scrunchies, pearl hairpins, cream plush bear charm, and pastel French macarons.',
    1899,
    IMG_GIRLS_STATIONERY,
    [
      'Satin Long-Tail Coquette Hair Bow',
      'Champagne & Rose Silk Scrunchies',
      'Pearl Embellished Hairpin Trio',
      'Mini Cream Plush Bear Keychain',
      'Artisan French Macarons Box',
    ],
    ['Birthday', 'Valentine'],
    ['Cute & Aesthetic', 'Modern'],
    'Birthday Hampers',
    { tag: 'New Arrival', popularity: 95 }
  ),
  mkHamper(
    'gh-pearl-luxury',
    'girls',
    'Pearl & Rose-Gold Luxury Trunk',
    'Luxury Edition',
    'Rose-gold watch · Pearl necklace · Velvet jewellery box · Parfum',
    'Our flagship luxury gift suite for her combining a mother-of-pearl watch, freshwater pearl necklace, travel jewellery box, mini wild rose parfum, and raspberry truffles.',
    4499,
    IMG_GIRLS_HERO,
    [
      'Rose-Gold Minimalist Wrist Watch',
      'Freshwater Pearl Pendant Necklace',
      'Aesthetic Velvet Travel Jewellery Box',
      'Wild Rose & Bergamot Mini Parfum',
      'Raspberry & Rose Dark Truffles',
    ],
    ['Anniversary', 'Birthday', 'Wedding'],
    ['Luxury', 'Modern'],
    'Luxury Hampers',
    { tag: 'Featured', popularity: 98 }
  ),
  mkHamper(
    'gh-stationery-lover',
    'girls',
    'Dreamer Stationery & Wax Seal Box',
    'Stationery Lover',
    'Pastel planner · Gold gel pens · Wax seal kit · Ceramic mug',
    'Designed for journal lovers and creatives with a linen undated planner, champagne gel pen trio, botanical wax seal kit, aesthetic sticker booklet, and gold-rim latte mug.',
    2299,
    IMG_GIRLS_STATIONERY,
    [
      'Linen-Bound Pastel Aesthetic Planner',
      'Champagne Gold Gel Pen Trio',
      'Brass Wax Seal Stamp & Beads Kit',
      'Aesthetic Pastel Sticker Booklet',
      'Matte Cream Gold-Rim Ceramic Mug',
    ],
    ['Birthday', 'Thank You'],
    ['Cute & Aesthetic', 'Minimalist'],
    'Customized Hampers',
    { tag: 'Best Seller', popularity: 96 }
  ),
  mkHamper(
    'gh-coffee-macaron',
    'girls',
    'Café & Macaron Ritual Hamper',
    'Coffee & Tea Lover',
    'Gold-rim mug · Loose rose tea · Macarons · Berry truffles · Journal',
    'A serene afternoon treat featuring a stoneware latte mug, chamomile rose tea tin, pastel French macarons, raspberry dark truffles, and pocket cream linen journal.',
    2099,
    IMG_GIRLS_STATIONERY,
    [
      'Matte Cream Gold-Rim Ceramic Mug',
      'Organic Chamomile & Rose Loose Tea',
      'Artisan French Macarons Box',
      'Raspberry & Rose Dark Truffles',
      'Pocket Cream Linen Journal',
    ],
    ['Birthday', 'Thank You'],
    ['Minimalist', 'Cute & Aesthetic'],
    'Chocolate Hampers',
    { popularity: 92 }
  ),
  mkHamper(
    'gh-perfume-beauty',
    'girls',
    'Rose Parfum & Velvet Glow Suite',
    'Perfume & Beauty',
    'Wild rose parfum · Lip gloss · Cream blush · Nail trio · Compact mirror',
    'Chic vanity essentials uniting airy wild rose eau de parfum, tinted rose lip gloss, dusty peach cream blush, pastel nail enamel trio, and vintage brass pocket mirror.',
    2799,
    IMG_BIRTHDAY,
    [
      'Wild Rose & Bergamot Mini Parfum',
      'Tinted Glass Rose Lip Gloss',
      'Soft-Focus Cream Blush Compact',
      'Pastel Breathable Nail Enamel Trio',
      'Vintage Brass Pocket Mirror Compact',
    ],
    ['Birthday', 'Valentine', 'Anniversary'],
    ['Modern', 'Luxury'],
    'Beauty and Skincare Hampers',
    { popularity: 94 }
  ),
  mkHamper(
    'gh-best-friend',
    'girls',
    'Best Friend Sunshine Box',
    'Best Friend',
    'Korean hoops · Scrunchies · Custom mug · Plush keychain · Macarons',
    'Playful, thoughtful gifting for your favourite friend with dainty pearl hoops, silk scrunchies, plush bear bag charm, custom name latte mug, and macarons.',
    1999,
    IMG_GIRLS_STATIONERY,
    [
      'Dainty Huggie Pearl Hoop Earrings',
      'Champagne & Rose Silk Scrunchies',
      'Mini Cream Plush Bear Keychain',
      'Custom Name Ceramic Coffee Mug',
      'Artisan French Macarons Box',
    ],
    ['Birthday', 'Thank You'],
    ['Cute & Aesthetic', 'Personalised'],
    'Thank You Hampers',
    { popularity: 93 }
  ),
  mkHamper(
    'gh-girlfriend',
    'girls',
    'Girlfriend Romance Edition',
    'Girlfriend',
    'Initial pendant · Silk mask · Polaroid album · Rose parfum · Truffles',
    'Keep it deeply personal with a custom initial gold pendant, blush mulberry silk sleep mask, archival polaroid memory album, wild rose parfum, and dark berry truffles.',
    3299,
    IMG_GIRLS_HERO,
    [
      'Engraved Gold Initial Pendant',
      'Blush Mulberry Silk Sleep Mask',
      'Polaroid Aesthetic Memory Album',
      'Wild Rose & Bergamot Mini Parfum',
      'Raspberry & Rose Dark Truffles',
    ],
    ['Valentine', 'Anniversary', 'Birthday'],
    ['Personalised', 'Luxury'],
    "Valentine's Day Hampers",
    { tag: 'Featured', popularity: 96 }
  ),
  mkHamper(
    'gh-anniversary',
    'girls',
    'Heirloom Anniversary Keepsake Box',
    'Anniversary',
    'Custom LED lamp · Mini shoulder bag · Silk scarf · Jewellery case',
    'Celebrate every milestone with a monogrammed jewellery case, cream vegan-leather mini shoulder bag, mulberry silk scarf, warm-glow personalised LED lamp, and foil card.',
    3999,
    IMG_SIGNATURE,
    [
      'Minimalist Cream Mini Shoulder Bag',
      'Printed Mulberry Silk Neck Scarf',
      'Monogrammed Mini Jewellery Case',
      'Personalised Warm-Glow LED Lamp',
      'Custom Foil Keepsake Message Card',
    ],
    ['Anniversary', 'Valentine'],
    ['Luxury', 'Personalised'],
    'Anniversary Hampers',
    { popularity: 94 }
  ),
  mkHamper(
    'gh-sister',
    'girls',
    'Sister Keepsake & Vanity Hamper',
    'Sister',
    'Quilted pouch · Hand cream trio · Claw clip · Ruffle socks · Chocolates',
    'Easy, joyful gifting for sisters featuring a floral quilted vanity pouch, jasmine hand cream trio, Korean claw clip, cozy ankle socks, and berry dark chocolate truffles.',
    2199,
    IMG_BIRTHDAY,
    [
      'Quilted Cotton Vanity Pouch',
      'Whipped Shea & Jasmine Hand Cream Trio',
      'Korean Tortoise Matte Claw Clip',
      'Cozy Ribbed Ruffle Ankle Socks',
      'Raspberry & Rose Dark Truffles',
    ],
    ['Birthday', 'Festival', 'Thank You'],
    ['Cute & Aesthetic', 'Modern'],
    'Birthday Hampers',
    { popularity: 92 }
  ),
  mkHamper(
    'gh-minimalist',
    'girls',
    'Quiet Minimalist Botanical Box',
    'Minimalist Girl',
    'Stackable rings · Tinted sunglasses · Rose mist · Linen journal',
    'Uncluttered modern grace bringing together thin stackable rings, champagne tinted sunglasses, organic rose face mist, cream pocket journal, and chamomile tea.',
    2399,
    IMG_SKINCARE,
    [
      'Stackable Minimalist Gold Rings',
      'Retro Champagne Tinted Sunglasses',
      'Damask Rose Hydrating Face Mist',
      'Pocket Cream Linen Journal',
      'Organic Chamomile & Rose Loose Tea',
    ],
    ['Birthday', 'Thank You'],
    ['Minimalist', 'Modern'],
    'Customized Hampers',
    { popularity: 91 }
  ),
  // 4 Traditional Indian Girls Hampers
  mkHamper(
    'gth-kundan-trousseau',
    'girls',
    'Maharani Kundan & Potli Trousseau',
    'Traditional Wedding',
    'Kundan choker · Chandbalis · Silk potli · Bangles · Bindi booklet',
    'A heritage keepsake uniting Kundan statement jewellery, pearl-drop chandbalis, embroidered silk potli bag, festive bangles, and velvet bindi booklet.',
    3999,
    IMG_TRAD_JEWELLERY,
    [
      'Kundan Statement Choker Necklace',
      'Pearl-Drop Chandbali Earrings',
      'Hand-Embroidered Silk Potli Bag',
      'Festive Mirror & Pearl Bangles',
      'Heritage Velvet Bindi Booklet',
    ],
    ['Wedding', 'Festival'],
    ['Traditional', 'Luxury', 'Festive'],
    'Wedding Hampers',
    { isTraditional: true, traditionalSubcollection: 'Traditional Gifts for Her', tag: 'Featured', popularity: 98 }
  ),
  mkHamper(
    'gth-bridesmaid',
    'girls',
    'Bridesmaid Zari & Mehendi Box',
    'Bridesmaid & Haldi',
    'Oxidised jhumkas · Silk potli · Mehendi cones · Rose attar · Bangles',
    'Thoughtful bridal-party favors pairing oxidised silver jhumkas, zari silk potli bag, gold-foil organic mehendi cones, mini damask rose attar, and mirror bangles.',
    2499,
    IMG_TRAD_BRIDESMAID,
    [
      'Antique Oxidised Silver Jhumkas',
      'Hand-Embroidered Silk Potli Bag',
      'Gold-Foil Organic Mehendi Cones',
      'Mini Damask Rose Crystal Attar',
      'Festive Mirror & Pearl Bangles',
    ],
    ['Wedding', 'Festival'],
    ['Traditional', 'Festive', 'Cute & Aesthetic'],
    'Wedding Hampers',
    { isTraditional: true, traditionalSubcollection: 'Bridesmaid Hampers', tag: 'New Arrival', popularity: 95 }
  ),
  mkHamper(
    'gth-diwali',
    'girls',
    'Diwali Lotus Diya & Attar Edit',
    'Diwali Gifting',
    'Brass lotus diya · Sandalwood candle · Rose attar · Bindi · Sweets',
    'Illuminate the Festival of Lights with a brass lotus diya & sandalwood candle duo, pure rose attar, pearl bangles, heritage bindi booklet, and gold-leaf festive box.',
    2199,
    IMG_TRAD_DIWALI,
    [
      'Brass Lotus Diya & Sandalwood Candle',
      'Mini Damask Rose Crystal Attar',
      'Festive Mirror & Pearl Bangles',
      'Heritage Velvet Bindi Booklet',
      'Custom Foil Keepsake Message Card',
    ],
    ['Festival', 'Thank You'],
    ['Traditional', 'Festive'],
    'Festival Hampers',
    { isTraditional: true, traditionalSubcollection: 'Diwali Hampers', popularity: 94 }
  ),
  mkHamper(
    'gth-rakhi',
    'girls',
    'Rakhi Sister Shagun Keepsake Box',
    'Rakhi Gifting',
    'Chandbali earrings · Silk potli · Rose lip gloss · Macarons · Card',
    'Celebrate sisters with a joyful fusion of heritage pearl chandbalis, zari silk potli bag, tinted glass lip gloss, French macarons, and bespoke greeting card.',
    2299,
    IMG_TRAD_BRIDESMAID,
    [
      'Pearl-Drop Chandbali Earrings',
      'Hand-Embroidered Silk Potli Bag',
      'Tinted Glass Rose Lip Gloss',
      'Artisan French Macarons Box',
      'Custom Foil Keepsake Message Card',
    ],
    ['Festival', 'Birthday'],
    ['Traditional', 'Festive', 'Personalised'],
    'Festival Hampers',
    { isTraditional: true, traditionalSubcollection: 'Rakhi Hampers', popularity: 93 }
  ),
];

export const ALL_AUDIENCE_HAMPERS: HamperProduct[] = [
  ...BOYS_READY_MADE_HAMPERS,
  ...BOYS_TRADITIONAL_HAMPERS,
  ...GIRLS_READY_MADE_HAMPERS,
];

export const ALL_INDIVIDUAL_PRODUCTS: AudienceProductItem[] = [
  ...BOYS_INDIVIDUAL_PRODUCTS,
  ...GIRLS_INDIVIDUAL_PRODUCTS,
];

// Convert an individual AudienceProductItem into a BuilderItem cleanly
export function audienceProductToBuilderItem(item: AudienceProductItem): BuilderItem {
  return {
    id: item.id,
    name: item.name,
    category: item.builderCategory,
    price: item.price,
    priceINR: item.priceINR,
    unitLabel: item.unitLabel,
    description: item.description,
    toneHex: item.toneHex,
    styleOrigin: item.styleOrigin,
    recipient: item.audience === 'boys' ? ['him'] : ['her'],
    audience: item.audience,
    sectionGroup: item.sectionTitle,
  };
}

// Unified pool of ALL products available for cross-collection mixing in the Custom Hamper Builder
export const UNIFIED_BUILDER_ITEMS: BuilderItem[] = [
  ...BOYS_INDIVIDUAL_PRODUCTS.map(audienceProductToBuilderItem),
  ...GIRLS_INDIVIDUAL_PRODUCTS.map(audienceProductToBuilderItem),
  ...ALL_BUILDER_ITEMS.map((item) => ({
    ...item,
    priceINR: item.priceINR ?? item.price,
    audience: 'universal' as const,
    sectionGroup: item.styleOrigin === 'Traditional' ? 'Traditional Atelier' : 'Signature Atelier',
  })),
];

export const BUILDER_OCCASIONS = [
  'Birthday',
  'Anniversary',
  'Wedding',
  'Engagement',
  'Rakhi',
  'Diwali',
  'Festive',
  'Best Friend',
  'Boyfriend / Girlfriend',
  'Brother / Sister',
  'Valentine',
  'Housewarming',
  'Graduation',
  'Thank You',
  'Corporate',
];

export const BUILDER_DECORATIONS: BuilderDecorationOption[] = [
  {
    id: 'fairy-lights',
    name: 'Warm Micro Fairy Lights',
    description: 'Soft amber copper-wire glow coiled through tissue bedding.',
    fee: 249,
    feeINR: 249,
  },
  {
    id: 'dried-floral-sprig',
    name: 'Dried Eucalyptus & Floral Sprig',
    description: 'Botanical accent tucked cleanly beneath the ribbon knot.',
    fee: 199,
    feeINR: 199,
  },
  {
    id: 'brass-charm-tag',
    name: 'Antique Brass Keepsake Charm',
    description: 'Engraved gold-tone hanging charm attached to the outer bow.',
    fee: 199,
    feeINR: 199,
  },
  {
    id: 'polaroid-tuck',
    name: 'Mini Photo Print & Twine Clip',
    description: 'Includes slot for a vintage matte memory print inside lid.',
    fee: 149,
    feeINR: 149,
  },
  {
    id: 'confetti-shred',
    name: 'Metallic Gold Shredded Fill',
    description: 'Plush layered paper cushioning for dramatic unboxing.',
    fee: 129,
    feeINR: 129,
  },
  {
    id: 'wax-seal-tag',
    name: 'Hand-Pressed Wax Seal Tag',
    description: 'Stamped champagne seal ribbon card tied outside the box.',
    fee: 179,
    feeINR: 179,
  },
];

// Find matching BuilderItems from a ready-made hamper's `includes` list (for "Customize in Builder")
export function getBuilderItemsForHamper(hamper: HamperProduct): BuilderItem[] {
  const matched: BuilderItem[] = [];
  const usedIds = new Set<string>();
  for (const label of hamper.includes) {
    const lower = label.toLowerCase();
    const hit = UNIFIED_BUILDER_ITEMS.find(
      (bi) =>
        !usedIds.has(bi.id) &&
        (bi.name.toLowerCase() === lower ||
          lower.includes(bi.name.toLowerCase().slice(0, 14)) ||
          bi.name.toLowerCase().includes(lower.slice(0, 14)))
    );
    if (hit) {
      usedIds.add(hit.id);
      matched.push(hit);
    }
  }
  return matched;
}
