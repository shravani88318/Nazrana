import {
  AlbumCoverId,
  CardFontFamily,
  GreetingCardDesignOption,
  MessageTone,
  PersonalizationConfig,
  PhotoPrintStyle,
} from '../types/hamper';

export const CARD_MESSAGE_MAX_CHARS = 250;
export const MAX_MEMORY_PHOTOS = 8;
export const MAX_PHOTO_FILE_BYTES = 5 * 1024 * 1024; // 5 MB
export const ALLOWED_PHOTO_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
export const ALLOWED_PHOTO_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp'];

export const MESSAGE_TONES: MessageTone[] = [
  'Heartfelt',
  'Romantic',
  'Cute',
  'Funny',
  'Emotional',
  'Friendship',
  'Birthday Wishes',
  'Anniversary Wishes',
  'Thank You',
  'Congratulations',
];

export const GREETING_CARD_DESIGNS: GreetingCardDesignOption[] = [
  {
    id: 'minimalist-elegant',
    name: 'Minimalist Elegant',
    subtitle: 'Quiet ivory arch & hairline frame',
    accentHex: '#755B49',
    surfaceHex: '#F8F3EC',
    borderHex: '#DFD2C2',
    insideBgHex: '#FFFDFA',
    textDefaultHex: '#403027',
    vectorStyle: 'minimalist',
    frontCaption: 'Just for You',
  },
  {
    id: 'floral-garden',
    name: 'Floral Garden',
    subtitle: 'Watercolor roses & eucalyptus',
    accentHex: '#8E6F68',
    surfaceHex: '#FBF7F2',
    borderHex: '#E6D6CC',
    insideBgHex: '#FFFDFA',
    textDefaultHex: '#463732',
    image: '/src/assets/images/card_floral_garden_1797672203587.jpg',
    frontCaption: 'With Warmth',
  },
  {
    id: 'soft-pink',
    name: 'Soft Pink',
    subtitle: 'Delicate blush veil & fine border',
    accentHex: '#B67D84',
    surfaceHex: '#F9ECEE',
    borderHex: '#E6C9CE',
    insideBgHex: '#FFFBFB',
    textDefaultHex: '#4E3135',
    vectorStyle: 'soft-pink',
    frontCaption: 'A Little Note',
  },
  {
    id: 'cute-coquette',
    name: 'Cute and Coquette',
    subtitle: 'Satin blush bow & pearl scallops',
    accentHex: '#C18B92',
    surfaceHex: '#FAF0F1',
    borderHex: '#E8CDD0',
    insideBgHex: '#FFFDFD',
    textDefaultHex: '#4B3236',
    image: '/src/assets/images/card_cute_coquette_1797672203552.jpg',
    frontCaption: 'With Love & Bows',
  },
  {
    id: 'luxury-champagne',
    name: 'Luxury Champagne',
    subtitle: 'Textured linen & debossed gold',
    accentHex: '#9A7844',
    surfaceHex: '#F2E7D8',
    borderHex: '#D8C2A2',
    insideBgHex: '#FFFBF5',
    textDefaultHex: '#403027',
    image: '/src/assets/images/card_luxury_champagne_1797672205398.jpg',
    frontCaption: 'NAZRANA Atelier',
  },
  {
    id: 'birthday-celebration',
    name: 'Birthday Celebration',
    subtitle: 'Champagne coupe & pastel tapers',
    accentHex: '#9E7B4E',
    surfaceHex: '#FAF5EC',
    borderHex: '#E3D5BD',
    insideBgHex: '#FFFDF9',
    textDefaultHex: '#403027',
    image: '/src/assets/images/card_birthday_1797672203913.jpg',
    frontCaption: 'Happy Birthday',
  },
  {
    id: 'romantic-love',
    name: 'Romantic Love',
    subtitle: 'Pressed dusty rose & wax seal',
    accentHex: '#936267',
    surfaceHex: '#F7EFE9',
    borderHex: '#DECBC0',
    insideBgHex: '#FFFDFB',
    textDefaultHex: '#462D30',
    image: '/src/assets/images/card_romantic_love_1797672205638.jpg',
    frontCaption: 'Always Yours',
  },
  {
    id: 'traditional-indian',
    name: 'Traditional Indian',
    subtitle: 'Antique gold lotus & marigold arch',
    accentHex: '#9A722A',
    surfaceHex: '#562127',
    borderHex: '#C9A45C',
    insideBgHex: '#FFF9F0',
    textDefaultHex: '#3E251F',
    image: '/src/assets/images/card_traditional_indian_1797672202728.jpg',
    frontCaption: 'Shubh Kaamnayein',
  },
  {
    id: 'pastel-aesthetic',
    name: 'Pastel Aesthetic',
    subtitle: 'Soft lavender, blush & sage wash',
    accentHex: '#8E7A9A',
    surfaceHex: '#F4F0F7',
    borderHex: '#DDD4E4',
    insideBgHex: '#FEFCFF',
    textDefaultHex: '#3E3346',
    vectorStyle: 'pastel',
    frontCaption: 'Made With Care',
  },
  {
    id: 'modern-typography',
    name: 'Modern Typography',
    subtitle: 'Crisp editorial serif monogram',
    accentHex: '#403027',
    surfaceHex: '#FFFFFF',
    borderHex: '#D8CFC4',
    insideBgHex: '#FFFFFF',
    textDefaultHex: '#2C211B',
    vectorStyle: 'modern-typo',
    frontCaption: 'FOR YOU.',
  },
];

export interface CardFontOption {
  id: CardFontFamily;
  label: string;
  className: string;
  sample: string;
  sizeClasses: {
    sm: string;
    md: string;
    lg: string;
  };
}

export const CARD_FONT_OPTIONS: CardFontOption[] = [
  {
    id: 'elegant-script',
    label: 'Elegant Script',
    className: 'font-card-script',
    sample: 'With love',
    sizeClasses: {
      sm: 'text-[22px] leading-[1.35]',
      md: 'text-[26px] leading-[1.32]',
      lg: 'text-[31px] leading-[1.28]',
    },
  },
  {
    id: 'handwritten',
    label: 'Handwritten',
    className: 'font-card-handwritten',
    sample: 'Always here',
    sizeClasses: {
      sm: 'text-[19px] leading-[1.35]',
      md: 'text-[23px] leading-[1.32]',
      lg: 'text-[27px] leading-[1.28]',
    },
  },
  {
    id: 'classic-serif',
    label: 'Classic Serif',
    className: 'font-card-serif',
    sample: 'Warmest wishes',
    sizeClasses: {
      sm: 'text-[16px] leading-[1.55]',
      md: 'text-[19px] leading-[1.5]',
      lg: 'text-[22px] leading-[1.45]',
    },
  },
  {
    id: 'modern-sans',
    label: 'Modern Sans Serif',
    className: 'font-card-sans',
    sample: 'Just for you',
    sizeClasses: {
      sm: 'text-[13px] leading-[1.6]',
      md: 'text-[15px] leading-[1.58]',
      lg: 'text-[17px] leading-[1.52]',
    },
  },
  {
    id: 'romantic-calligraphy',
    label: 'Romantic Calligraphy',
    className: 'font-card-calligraphy',
    sample: 'Forever yours',
    sizeClasses: {
      sm: 'text-[22px] leading-[1.35]',
      md: 'text-[26px] leading-[1.3]',
      lg: 'text-[31px] leading-[1.26]',
    },
  },
];

export const CARD_TEXT_COLORS: { name: string; hex: string }[] = [
  { name: 'Deep Espresso', hex: '#403027' },
  { name: 'Muted Brown', hex: '#755B49' },
  { name: 'Vintage Burgundy', hex: '#6B2A34' },
  { name: 'Dusty Rose', hex: '#9E6169' },
  { name: 'Forest Sage', hex: '#3F5648' },
  { name: 'Burnished Gold', hex: '#997334' },
];

export interface PhotoPrintStyleOption {
  id: PhotoPrintStyle;
  name: string;
  tagline: string;
  description: string;
  priceINR: number;
  extraPhotoPriceINR: number;
}

export const PHOTO_PRINT_STYLES: PhotoPrintStyleOption[] = [
  {
    id: 'polaroid',
    name: 'Polaroid Prints',
    tagline: 'Classic white border & caption',
    description: 'Thick matte instant-photo cards with handwritten-style caption space underneath.',
    priceINR: 199,
    extraPhotoPriceINR: 39,
  },
  {
    id: 'photo-strip',
    name: 'Photo Strips',
    tagline: 'Vertical film-strip keepsake',
    description: 'Up to 4 memories arranged vertically in a classic cinema booth strip.',
    priceINR: 249,
    extraPhotoPriceINR: 0,
  },
  {
    id: 'mini-prints',
    name: 'Mini Photo Prints',
    tagline: 'Crisp minimal border prints',
    description: 'Pocket-sized rectangular satin prints neatly tucked under the hamper ribbon.',
    priceINR: 149,
    extraPhotoPriceINR: 29,
  },
  {
    id: 'mini-album',
    name: 'Mini Memory Album',
    tagline: 'Bound keepsake photo booklet',
    description: 'A tactile mini hardcover album with your chosen cover design and custom title.',
    priceINR: 399,
    extraPhotoPriceINR: 0,
  },
];

export interface AlbumCoverOption {
  id: AlbumCoverId;
  name: string;
  bgHex: string;
  borderHex: string;
  accentHex: string;
  textHex: string;
}

export const ALBUM_COVER_OPTIONS: AlbumCoverOption[] = [
  {
    id: 'ivory-linen',
    name: 'Ivory Linen',
    bgHex: '#F8F3EC',
    borderHex: '#D9CCBA',
    accentHex: '#9A7844',
    textHex: '#403027',
  },
  {
    id: 'dusty-rose',
    name: 'Dusty Rose',
    bgHex: '#EED6D3',
    borderHex: '#D4B0AB',
    accentHex: '#8E5A5E',
    textHex: '#4A2B2E',
  },
  {
    id: 'champagne-foil',
    name: 'Champagne Foil',
    bgHex: '#E9DCCB',
    borderHex: '#C9B190',
    accentHex: '#7A5B32',
    textHex: '#3D2B1D',
  },
  {
    id: 'heritage-maroon',
    name: 'Heritage Maroon',
    bgHex: '#4F1E25',
    borderHex: '#C9A45C',
    accentHex: '#E4C582',
    textHex: '#FBF5EA',
  },
];

export const DEFAULT_PERSONALIZATION: PersonalizationConfig = {
  card: {
    designId: 'luxury-champagne',
    tone: 'Heartfelt',
    message: '',
    recipientName: '',
    senderName: '',
    fontFamily: 'classic-serif',
    fontStyle: 'italic',
    fontSize: 'md',
    textColor: '#403027',
    textAlign: 'center',
  },
  memories: {
    enabled: false,
    style: 'polaroid',
    albumCoverId: 'ivory-linen',
    albumTitle: 'Our Favourite Moments',
    photos: [],
  },
};

export function computeMemoriesFeeINR(memories: PersonalizationConfig['memories']): number {
  if (!memories.enabled || memories.photos.length === 0) return 0;
  const style = PHOTO_PRINT_STYLES.find((s) => s.id === memories.style) || PHOTO_PRINT_STYLES[0];
  const totalCopies = memories.photos.reduce((sum, p) => sum + Math.max(1, p.quantity || 1), 0);

  if (memories.style === 'mini-album') {
    return style.priceINR;
  }
  if (memories.style === 'photo-strip') {
    const stripsNeeded = Math.max(1, Math.ceil(totalCopies / 4));
    return style.priceINR * stripsNeeded;
  }
  const extraCopies = Math.max(0, totalCopies - 3);
  return style.priceINR + extraCopies * style.extraPhotoPriceINR;
}

export function buildPersonalizationNoteSummary(
  personalization: PersonalizationConfig,
  maxLen = 500
): string {
  const parts: string[] = [];
  const { card, memories } = personalization;
  const design = GREETING_CARD_DESIGNS.find((d) => d.id === card.designId);

  if (card.recipientName.trim()) parts.push(`To: ${card.recipientName.trim()}`);
  if (card.senderName.trim()) parts.push(`From: ${card.senderName.trim()}`);
  if (design) parts.push(`Card: ${design.name}`);
  if (card.message.trim()) parts.push(`"${card.message.trim()}"`);

  if (memories.enabled && memories.photos.length > 0) {
    const style = PHOTO_PRINT_STYLES.find((s) => s.id === memories.style);
    const totalCopies = memories.photos.reduce((sum, p) => sum + Math.max(1, p.quantity || 1), 0);
    const albumSuffix =
      memories.style === 'mini-album' && memories.albumTitle.trim()
        ? ` — "${memories.albumTitle.trim()}"`
        : '';
    parts.push(
      `Memories: ${style?.name || memories.style} (${memories.photos.length} ${
        memories.photos.length === 1 ? 'photo' : 'photos'
      }, ${totalCopies} prints)${albumSuffix}`
    );
  }

  return parts.join(' | ').slice(0, maxLen);
}
