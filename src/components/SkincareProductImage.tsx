import React, { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';
import {
  ApprovedSkincareBrand,
  getBrandProfileByName,
  getProductsByBrand,
  INDIAN_SKINCARE_ITEMS,
  IndianSkincareHamper,
  SkincareBrandProfile,
  SkincarePackFormat,
} from '../data/indianSkincareCatalog';

interface SkincareProductImageProps {
  src?: string;
  brand: ApprovedSkincareBrand;
  name: string;
  variantLabel: string;
  packFormat: SkincarePackFormat;
  toneHex?: string;
  className?: string;
  compact?: boolean;
}

export const SkincareProductImage: React.FC<SkincareProductImageProps> = ({
  src,
  brand,
  name,
  variantLabel,
  packFormat,
  toneHex = '#E9DCCB',
  className = '',
  compact = false,
}) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  const profile = getBrandProfileByName(brand);
  const accentHex = profile?.accentHex ?? '#403027';
  const surfaceHex = profile?.surfaceHex ?? '#FAF8F5';

  if (src && !failed) {
    return (
      <div
        className={`relative w-full h-full bg-white flex items-center justify-center p-3 overflow-hidden ${className}`}
      >
        <img
          src={src}
          alt={`${brand} ${name} — ${variantLabel}`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="w-full h-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full flex flex-col items-center justify-center text-center px-5 py-5 select-none border-b border-[#E9DCCB]/70 ${className}`}
      style={{ backgroundColor: surfaceHex }}
      role="img"
      aria-label={`Image unavailable for ${brand} ${name} (${variantLabel})`}
    >
      <span
        className="w-8 h-1 rounded-full mb-3 opacity-85"
        style={{ backgroundColor: toneHex }}
        aria-hidden="true"
      />

      <div className="flex items-center justify-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-[#755B49] font-medium mb-1.5">
        <ImageOff className="w-3 h-3 shrink-0" aria-hidden="true" />
        <span>Image Unavailable</span>
      </div>

      <p
        className={`font-display ${compact ? 'text-base' : 'text-lg'} leading-tight font-medium max-w-[92%]`}
        style={{ color: accentHex }}
      >
        {brand}
      </p>

      <p
        className={`${
          compact ? 'text-[10.5px] line-clamp-1' : 'text-[11.5px] line-clamp-2'
        } text-[#403027] font-medium mt-1 max-w-[92%] leading-snug`}
      >
        {name}
      </p>

      <p className="text-[10px] text-[#755B49] mt-1.5 tabular-nums">
        {packFormat} · {variantLabel}
      </p>
    </div>
  );
};

interface SkincareBrandCardVisualProps {
  brand: SkincareBrandProfile;
  hero?: boolean;
  className?: string;
}

export const SkincareBrandCardVisual: React.FC<SkincareBrandCardVisualProps> = ({
  brand,
  hero = false,
  className = '',
}) => {
  const products = getProductsByBrand(brand.name).filter((p) => Boolean(p.image));
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setFailedUrls({});
  }, [brand.slug]);

  const valid = products.filter((p) => p.image && !failedUrls[p.image]).slice(0, 3);
  const handleError = (url?: string) => {
    if (!url) return;
    setFailedUrls((prev) => ({ ...prev, [url]: true }));
  };

  if (valid.length === 0) {
    return (
      <div
        className={`relative w-full h-full flex flex-col items-center justify-center text-center p-6 ${className}`}
        style={{ backgroundColor: brand.surfaceHex }}
      >
        <ImageOff className="w-5 h-5 text-[#755B49] mb-2" aria-hidden="true" />
        <p className="font-display text-2xl text-[#403027]">{brand.name}</p>
        <p className="text-xs text-[#755B49] mt-1">Image unavailable</p>
      </div>
    );
  }

  const primary = valid[0];
  const secondary = valid.slice(1, 3);

  return (
    <div
      className={`relative w-full h-full grid grid-cols-12 gap-px bg-[#E9DCCB]/45 overflow-hidden ${className}`}
    >
      <div
        className={`${
          secondary.length > 0 ? 'col-span-7' : 'col-span-12'
        } bg-white flex items-center justify-center ${hero ? 'p-5 sm:p-8' : 'p-3'}`}
      >
        <img
          src={primary.image}
          alt={`${primary.brand} ${primary.name}`}
          onError={() => handleError(primary.image)}
          className="w-full h-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.04]"
        />
      </div>

      {secondary.length > 0 && (
        <div className="col-span-5 grid grid-rows-2 gap-px bg-[#E9DCCB]/45 h-full">
          {secondary.map((prod) => (
            <div
              key={prod.id}
              className={`bg-white flex items-center justify-center ${hero ? 'p-3 sm:p-5' : 'p-2'} overflow-hidden`}
            >
              <img
                src={prod.image}
                alt={`${prod.brand} ${prod.name}`}
                loading="lazy"
                onError={() => handleError(prod.image)}
                className="w-full h-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

interface SkincareHamperVisualProps {
  hamper: IndianSkincareHamper;
  compact?: boolean;
  className?: string;
}

export const SkincareHamperVisual: React.FC<SkincareHamperVisualProps> = ({
  hamper,
  compact = false,
  className = '',
}) => {
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setFailedUrls({});
  }, [hamper.id]);

  const includedItems = hamper.defaultItemIds
    .map((id) => INDIAN_SKINCARE_ITEMS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const validItems = includedItems.filter(
    (item) => item.image && !failedUrls[item.image]
  );

  const handleError = (url?: string) => {
    if (!url) return;
    setFailedUrls((prev) => ({ ...prev, [url]: true }));
  };

  if (validItems.length >= 2) {
    const shown = validItems.slice(0, 4);
    const padClass = compact ? 'p-2' : 'p-2.5';

    if (shown.length === 2) {
      return (
        <div
          className={`relative w-full h-full grid grid-cols-2 gap-px bg-[#E9DCCB]/45 overflow-hidden ${className}`}
        >
          {shown.map((item) => (
            <div
              key={item.id}
              className={`bg-white flex items-center justify-center ${padClass} overflow-hidden`}
            >
              <img
                src={item.image}
                alt={`${item.brand} ${item.name}`}
                loading="lazy"
                onError={() => handleError(item.image)}
                className="w-full h-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
            </div>
          ))}
        </div>
      );
    }

    if (shown.length === 3) {
      return (
        <div
          className={`relative w-full h-full grid grid-cols-12 gap-px bg-[#E9DCCB]/45 overflow-hidden ${className}`}
        >
          <div className={`col-span-7 bg-white flex items-center justify-center ${padClass} overflow-hidden`}>
            <img
              src={shown[0].image}
              alt={`${shown[0].brand} ${shown[0].name}`}
              loading="lazy"
              onError={() => handleError(shown[0].image)}
              className="w-full h-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          </div>
          <div className="col-span-5 grid grid-rows-2 gap-px bg-[#E9DCCB]/45 h-full">
            {shown.slice(1).map((item) => (
              <div
                key={item.id}
                className="bg-white flex items-center justify-center p-2 overflow-hidden"
              >
                <img
                  src={item.image}
                  alt={`${item.brand} ${item.name}`}
                  loading="lazy"
                  onError={() => handleError(item.image)}
                  className="w-full h-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </div>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div
        className={`relative w-full h-full grid grid-cols-2 grid-rows-2 gap-px bg-[#E9DCCB]/45 overflow-hidden ${className}`}
      >
        {shown.map((item) => (
          <div
            key={item.id}
            className="bg-white flex items-center justify-center p-2 overflow-hidden"
          >
            <img
              src={item.image}
              alt={`${item.brand} ${item.name}`}
              loading="lazy"
              onError={() => handleError(item.image)}
              className="w-full h-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          </div>
        ))}
      </div>
    );
  }

  if (validItems.length === 1) {
    const only = validItems[0];
    return (
      <div
        className={`relative w-full h-full bg-white flex items-center justify-center p-4 overflow-hidden ${className}`}
      >
        <img
          src={only.image}
          alt={`${only.brand} ${only.name}`}
          loading="lazy"
          onError={() => handleError(only.image)}
          className="w-full h-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  const primaryProfile = getBrandProfileByName(hamper.brands[0]);
  const accentHex = primaryProfile?.accentHex ?? '#403027';
  const surfaceHex = primaryProfile?.surfaceHex ?? '#F8F3EC';

  return (
    <div
      className={`relative w-full h-full flex flex-col items-center justify-center text-center px-5 py-5 select-none border-b border-[#E9DCCB]/70 ${className}`}
      style={{ backgroundColor: surfaceHex }}
      role="img"
      aria-label={`Image unavailable for ${hamper.name}`}
    >
      <div className="flex items-center justify-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-[#755B49] font-medium mb-1.5">
        <ImageOff className="w-3 h-3 shrink-0" aria-hidden="true" />
        <span>Image Unavailable</span>
      </div>

      <p
        className={`${
          compact ? 'text-[10px]' : 'text-[10.5px]'
        } uppercase tracking-[0.14em] font-medium max-w-[92%] truncate`}
        style={{ color: accentHex }}
      >
        {hamper.brands.join(' · ')}
      </p>

      <p
        className={`font-display ${
          compact ? 'text-lg line-clamp-2' : 'text-xl line-clamp-2'
        } text-[#403027] leading-snug mt-1 max-w-[90%]`}
      >
        {hamper.name}
      </p>
    </div>
  );
};
