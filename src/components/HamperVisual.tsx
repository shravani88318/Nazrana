import React, { useEffect, useState } from 'react';
import { Package } from 'lucide-react';

export interface HamperVisualProduct {
  id?: string;
  name: string;
  image: string;
  subtitle?: string;
  category?: string;
  tag?: string;
  includes?: string[];
  audienceTag?: string;
}

interface HamperVisualProps {
  product: HamperVisualProduct;
  alt?: string;
  className?: string;
  compact?: boolean;
}

interface PaletteStyle {
  bg: string;
  border: string;
  accent: string;
  muted: string;
  dot: string;
  label: string;
}

function getHamperPalette(product: HamperVisualProduct): PaletteStyle {
  const id = product.id || '';
  if (id.startsWith('oa-')) {
    return {
      bg: '#F4ECE3',
      border: '#DFD0BF',
      accent: '#403027',
      muted: '#755B49',
      dot: '#B8977E',
      label: 'The Outfit Affair',
    };
  }
  if (id.startsWith('col-sc-')) {
    return {
      bg: '#EDF1EC',
      border: '#CFD9CC',
      accent: '#354236',
      muted: '#5D6E5E',
      dot: '#8CA08A',
      label: 'Self-Care Sundays',
    };
  }
  if (id.startsWith('col-bf-')) {
    return {
      bg: '#F7ECEA',
      border: '#E5CFC9',
      accent: '#4A312E',
      muted: '#865F59',
      dot: '#CFA59E',
      label: 'Bestie Forever',
    };
  }
  if (id.startsWith('col-ce-')) {
    return {
      bg: '#EFECE6',
      border: '#D6CFC3',
      accent: '#2D2A26',
      muted: '#665E54',
      dot: '#9A8E7E',
      label: 'Corporate Elegance',
    };
  }
  if (id.startsWith('col-dt-')) {
    return {
      bg: '#F5E9E4',
      border: '#DFC3B8',
      accent: '#4D2B24',
      muted: '#855346',
      dot: '#C18B72',
      label: 'Desi Traditions',
    };
  }
  if (id.startsWith('col-ln-')) {
    return {
      bg: '#F5EBEB',
      border: '#E0CACA',
      accent: '#492E30',
      muted: '#825B5E',
      dot: '#C69A9E',
      label: 'Love Notes',
    };
  }
  if (id.startsWith('col-ll-')) {
    return {
      bg: '#F2EDE4',
      border: '#DCD1BE',
      accent: '#3B3022',
      muted: '#74624B',
      dot: '#B49A6E',
      label: 'Little Luxuries',
    };
  }
  return {
    bg: '#F4ECE3',
    border: '#E2D4C4',
    accent: '#403027',
    muted: '#755B49',
    dot: '#B59B82',
    label: product.category || 'Curated Hamper',
  };
}

export const HamperVisual: React.FC<HamperVisualProps> = ({
  product,
  alt,
  className = 'w-full h-full object-cover',
  compact = false,
}) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [product.image]);

  if (product.image && !failed) {
    return (
      <img
        src={product.image}
        alt={alt || product.name}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    );
  }

  const palette = getHamperPalette(product);

  if (compact) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center p-2 text-center"
        style={{ backgroundColor: palette.bg, color: palette.accent }}
        role="img"
        aria-label={alt || `${product.name} contents pending photograph`}
      >
        <Package className="w-5 h-5 mb-1 opacity-80" strokeWidth={1.5} />
        <span className="text-[9px] font-medium uppercase tracking-[0.12em] leading-tight opacity-75">
          Box Spec
        </span>
      </div>
    );
  }

  const items = Array.isArray(product.includes) ? product.includes.filter(Boolean) : [];
  const visibleItems = items.slice(0, 4);
  const extraCount = Math.max(0, items.length - visibleItems.length);
  const metaLine = product.audienceTag
    ? `${palette.label} · ${product.audienceTag}`
    : palette.label;

  return (
    <div
      className="w-full h-full flex flex-col justify-between p-4 sm:p-5 text-left select-none"
      style={{ backgroundColor: palette.bg }}
      role="img"
      aria-label={`${product.name} — box contents overview`}
    >
      <div
        className="w-full h-full rounded-xl border flex flex-col justify-between p-3.5 sm:p-4"
        style={{ borderColor: palette.border, backgroundColor: 'rgba(255,253,249,0.68)' }}
      >
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span
              className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] font-medium truncate"
              style={{ color: palette.muted }}
            >
              <Package className="w-3 h-3 shrink-0" strokeWidth={1.6} aria-hidden="true" />
              <span className="truncate">{metaLine}</span>
            </span>
            <span
              className="text-[9.5px] uppercase tracking-[0.12em] shrink-0 opacity-75"
              style={{ color: palette.muted }}
            >
              Box Contents
            </span>
          </div>

          <p
            className="font-display text-lg sm:text-[19px] leading-snug line-clamp-2 pt-0.5"
            style={{ color: palette.accent }}
          >
            {product.name}
          </p>
        </div>

        {visibleItems.length > 0 ? (
          <ul className="space-y-1 my-2">
            {visibleItems.map((entry, idx) => (
              <li
                key={`${idx}-${entry}`}
                className="flex items-start gap-2 text-[11px] leading-snug"
                style={{ color: palette.accent }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                  style={{ backgroundColor: palette.dot }}
                  aria-hidden="true"
                />
                <span className="line-clamp-1">{entry}</span>
              </li>
            ))}
          </ul>
        ) : (
          product.subtitle && (
            <p className="text-[11px] leading-relaxed my-2 line-clamp-2" style={{ color: palette.muted }}>
              {product.subtitle}
            </p>
          )
        )}

        <div
          className="pt-2 border-t flex items-center justify-between gap-2 text-[10px]"
          style={{ borderColor: palette.border, color: palette.muted }}
        >
          <span>
            {items.length > 0
              ? `${items.length} curated item${items.length === 1 ? '' : 's'}${extraCount > 0 ? ` (+${extraCount} more)` : ''}`
              : 'Curated box specification'}
          </span>
          <span className="opacity-75">Photo pending</span>
        </div>
      </div>
    </div>
  );
};
