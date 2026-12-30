import { ALL_INDIVIDUAL_PRODUCTS } from '../data/boysGirlsCatalog';
import { ALL_BUILDER_ITEMS } from '../data/catalog';
import {
  INDIAN_SKINCARE_ITEMS,
  skincareItemToBuilderItem,
} from '../data/indianSkincareCatalog';
import { AudienceProductItem, BuilderItem, HamperProduct } from '../types/hamper';

export interface ResolvedWishlistItem {
  id: string;
  kind: 'hamper' | 'individual' | 'builder';
  name: string;
  subtitle: string;
  category: string;
  priceINR: number;
  image?: string;
  toneHex?: string;
  inStock: boolean;
  isTraditional?: boolean;
  audienceLabel?: string;
  sourceHamper?: HamperProduct;
  sourceIndividual?: AudienceProductItem;
  sourceBuilderItem?: BuilderItem;
}

export const WISHLIST_MAX_ITEMS = 100;
export const WISHLIST_STORAGE_KEY = 'nazrana_wishlist_v1';

export function dedupeWishlistIds(ids: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of ids) {
    const id = typeof raw === 'string' ? raw.trim() : '';
    if (!id || seen.has(id)) continue;
    seen.add(id);
    out.push(id);
    if (out.length >= WISHLIST_MAX_ITEMS) break;
  }
  return out;
}

export function resolveWishlistItems(
  wishlistIds: string[],
  products: HamperProduct[]
): ResolvedWishlistItem[] {
  const uniqueIds = dedupeWishlistIds(wishlistIds);
  if (uniqueIds.length === 0) return [];

  const hamperMap = new Map<string, HamperProduct>();
  products.forEach((p) => hamperMap.set(p.id, p));

  const individualMap = new Map<string, AudienceProductItem>();
  ALL_INDIVIDUAL_PRODUCTS.forEach((i) => individualMap.set(i.id, i));

  const builderMap = new Map<string, BuilderItem>();
  ALL_BUILDER_ITEMS.forEach((b) => builderMap.set(b.id, b));

  const skincareMap = new Map(INDIAN_SKINCARE_ITEMS.map((s) => [s.id, s]));

  const resolved: ResolvedWishlistItem[] = [];

  for (const id of uniqueIds) {
    const hamper = hamperMap.get(id);
    if (hamper) {
      resolved.push({
        id: hamper.id,
        kind: 'hamper',
        name: hamper.name,
        subtitle: hamper.subtitle,
        category: hamper.isTraditional
          ? hamper.traditionalBoysSubcollection ||
            hamper.traditionalSubcollection ||
            'Traditional Indian Hamper'
          : hamper.category,
        priceINR: hamper.priceINR ?? hamper.price,
        image: hamper.image,
        inStock: hamper.inStock,
        isTraditional: hamper.isTraditional,
        audienceLabel:
          hamper.audience === 'boys'
            ? 'For Him'
            : hamper.audience === 'girls'
            ? 'For Her'
            : undefined,
        sourceHamper: hamper,
      });
      continue;
    }

    const indiv = individualMap.get(id);
    if (indiv) {
      resolved.push({
        id: indiv.id,
        kind: 'individual',
        name: indiv.name,
        subtitle: `${indiv.unitLabel} · ${indiv.description}`,
        category: indiv.sectionTitle,
        priceINR: indiv.priceINR,
        image: indiv.image,
        toneHex: indiv.toneHex,
        inStock: true,
        isTraditional: indiv.isTraditional,
        audienceLabel: indiv.audience === 'boys' ? 'For Him' : 'For Her',
        sourceIndividual: indiv,
      });
      continue;
    }

    const builder = builderMap.get(id);
    if (builder) {
      resolved.push({
        id: builder.id,
        kind: 'builder',
        name: builder.name,
        subtitle: `${builder.unitLabel} · ${builder.description}`,
        category: `${builder.category} · Builder Item`,
        priceINR: builder.priceINR ?? builder.price,
        toneHex: builder.toneHex,
        inStock: true,
        isTraditional: builder.styleOrigin === 'Traditional',
        sourceBuilderItem: builder,
      });
      continue;
    }

    const [baseSkId, variantId] = id.split('::');
    const skincare = skincareMap.get(baseSkId);
    if (skincare) {
      const variant = variantId
        ? skincare.variants.find((v) => v.id === variantId) ?? skincare.variants[0]
        : skincare.variants[0];
      resolved.push({
        id,
        kind: 'builder',
        name: `${skincare.brand} ${skincare.name}`,
        subtitle: `${variant?.label ?? skincare.size} · ${skincare.note}`,
        category: `${skincare.brand} · ${skincare.type}`,
        priceINR: variant?.samplePriceINR ?? skincare.samplePriceINR,
        image: variant?.image ?? skincare.image,
        toneHex: skincare.toneHex,
        inStock: true,
        sourceBuilderItem: skincareItemToBuilderItem(skincare, variant),
      });
    }
  }

  return resolved;
}
