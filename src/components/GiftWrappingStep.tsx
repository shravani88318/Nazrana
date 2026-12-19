import React from 'react';
import { Check, Stamp } from 'lucide-react';
import {
  CUSTOM_WAX_SEAL_FEE,
  GIFT_RIBBONS,
  GIFT_WRAP_PAPERS,
  WAX_SEAL_COLORS,
  WAX_SEAL_MOTIFS,
} from '../data/catalog';
import { formatINR } from '../lib/currency';
import {
  GiftRibbonId,
  GiftWrapPaperId,
  GiftWrappingSelection,
  WaxSealColorId,
  WaxSealMotifId,
} from '../types/hamper';

interface GiftWrappingStepProps {
  value: GiftWrappingSelection;
  onChange: (next: GiftWrappingSelection) => void;
}

const WaxMotifSvg: React.FC<{
  motif: WaxSealMotifId;
  monogram: string;
  color: string;
  highlightColor: string;
}> = ({ motif, monogram, color, highlightColor }) => {
  if (motif === 'monogram') {
    const letters = (monogram.trim().toUpperCase().slice(0, 2) || 'NZ');
    return (
      <g>
        <text
          x="50"
          y="55"
          textAnchor="middle"
          fill={highlightColor}
          opacity="0.45"
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: letters.length === 1 ? '28px' : '22px',
            fontWeight: 600,
            letterSpacing: '0.06em',
          }}
        >
          {letters}
        </text>
        <text
          x="49.4"
          y="54.2"
          textAnchor="middle"
          fill={color}
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: letters.length === 1 ? '28px' : '22px',
            fontWeight: 600,
            letterSpacing: '0.06em',
          }}
        >
          {letters}
        </text>
      </g>
    );
  }

  if (motif === 'olive') {
    return (
      <g stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M36 66 C45 55, 53 45, 62 31" />
        <path d="M43 57 C36 53, 33 47, 36 43 C41 44, 45 49, 43 57 Z" fill={color} fillOpacity="0.22" />
        <path d="M51 47 C46 41, 45 35, 49 32 C54 34, 56 41, 51 47 Z" fill={color} fillOpacity="0.22" />
        <path d="M47 54 C54 53, 60 55, 62 60 C56 62, 50 59, 47 54 Z" fill={color} fillOpacity="0.22" />
        <path d="M55 42 C62 41, 66 44, 67 48 C62 50, 57 47, 55 42 Z" fill={color} fillOpacity="0.22" />
      </g>
    );
  }

  if (motif === 'crest') {
    return (
      <g stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M35 55 L38 40 L44 47 L50 36 L56 47 L62 40 L65 55 Z" fill={color} fillOpacity="0.18" />
        <path d="M36 60 H64" />
        <circle cx="50" cy="34" r="1.6" fill={color} />
        <circle cx="38" cy="38" r="1.3" fill={color} />
        <circle cx="62" cy="38" r="1.3" fill={color} />
        <path d="M33 65 C39 68, 61 68, 67 65" opacity="0.7" />
      </g>
    );
  }

  // rose
  return (
    <g stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <circle cx="50" cy="48" r="4" fill={color} fillOpacity="0.2" />
      <path d="M45 48 C45 42, 55 41, 56 47 C57 54, 46 57, 42 51 C38 44, 44 36, 52 36 C60 36, 65 44, 62 53 C59 61, 47 64, 40 59" />
      <path d="M50 61 V69" />
      <path d="M50 65 C44 63, 41 66, 42 68" />
      <path d="M50 64 C56 62, 59 65, 58 67" />
    </g>
  );
};

export const GiftWrappingStep: React.FC<GiftWrappingStepProps> = ({ value, onChange }) => {
  const selectedPaper =
    GIFT_WRAP_PAPERS.find((p) => p.id === value.paperId) || GIFT_WRAP_PAPERS[0];
  const selectedRibbon =
    GIFT_RIBBONS.find((r) => r.id === value.ribbonId) || GIFT_RIBBONS[0];
  const selectedWaxColor =
    WAX_SEAL_COLORS.find((w) => w.id === value.waxSealColorId) || WAX_SEAL_COLORS[0];

  const handlePaperSelect = (paperId: GiftWrapPaperId) => {
    const paper = GIFT_WRAP_PAPERS.find((p) => p.id === paperId);
    if (!paper) return;
    onChange({
      ...value,
      paperId: paper.id,
      paperName: paper.name,
      paperFee: paper.fee,
      totalFee: paper.fee + (value.waxSealEnabled ? CUSTOM_WAX_SEAL_FEE : 0),
    });
  };

  const handleRibbonSelect = (ribbonId: GiftRibbonId) => {
    const ribbon = GIFT_RIBBONS.find((r) => r.id === ribbonId);
    if (!ribbon) return;
    onChange({
      ...value,
      ribbonId: ribbon.id,
      ribbonName: ribbon.name,
    });
  };

  const handleToggleWaxSeal = (enabled: boolean) => {
    const waxSealFee = enabled ? CUSTOM_WAX_SEAL_FEE : 0;
    onChange({
      ...value,
      waxSealEnabled: enabled,
      waxSealFee,
      totalFee: value.paperFee + waxSealFee,
    });
  };

  const handleWaxColorSelect = (colorId: WaxSealColorId) => {
    const color = WAX_SEAL_COLORS.find((c) => c.id === colorId);
    if (!color) return;
    onChange({
      ...value,
      waxSealEnabled: true,
      waxSealColorId: color.id,
      waxSealColorName: color.name,
      waxSealFee: CUSTOM_WAX_SEAL_FEE,
      totalFee: value.paperFee + CUSTOM_WAX_SEAL_FEE,
    });
  };

  const handleMotifSelect = (motif: WaxSealMotifId) => {
    onChange({
      ...value,
      waxSealEnabled: true,
      waxSealMotif: motif,
      waxSealFee: CUSTOM_WAX_SEAL_FEE,
      totalFee: value.paperFee + CUSTOM_WAX_SEAL_FEE,
    });
  };

  const handleMonogramChange = (raw: string) => {
    const cleaned = raw.replace(/[^a-zA-Z]/g, '').toUpperCase().slice(0, 2);
    onChange({
      ...value,
      waxSealEnabled: true,
      waxSealMotif: 'monogram',
      waxSealMonogram: cleaned,
      waxSealFee: CUSTOM_WAX_SEAL_FEE,
      totalFee: value.paperFee + CUSTOM_WAX_SEAL_FEE,
    });
  };

  const previewSealLabel = value.waxSealEnabled
    ? `${selectedWaxColor.name} · ${
        value.waxSealMotif === 'monogram'
          ? `Monogram "${value.waxSealMonogram || 'NZ'}"`
          : WAX_SEAL_MOTIFS.find((m) => m.id === value.waxSealMotif)?.name || 'Emblem'
      }`
    : 'Signature Gold Foil Seal';

  return (
    <div className="space-y-5">
      {/* Live Parcel & Wax Seal Preview */}
      <div className="bg-white border border-[#E9DCCB] rounded-xl p-4 sm:p-5">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#755B49] font-medium">
              Live Finishing Preview
            </p>
            <p className="text-xs text-[#755B49]/85 mt-0.5">
              {selectedPaper.name} <span aria-hidden="true">·</span> {selectedRibbon.name}
            </p>
          </div>
          <p className="text-xs font-semibold text-[#403027] tabular-nums">
            {value.totalFee === 0 ? 'Complimentary' : `+${formatINR(value.totalFee)}`}
          </p>
        </div>

        <div className="relative h-48 rounded-lg overflow-hidden border border-[#E6DFD5]">
          <svg
            viewBox="0 0 480 220"
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full block"
            role="img"
            aria-label={`Preview of gift wrapped in ${selectedPaper.name} with ${selectedRibbon.name} ribbon and ${previewSealLabel}`}
          >
            <defs>
              <pattern
                id="wrap-linen"
                width="8"
                height="8"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M0 4 H8 M4 0 V8"
                  stroke={selectedPaper.patternHex}
                  strokeWidth="0.6"
                  opacity="0.55"
                />
              </pattern>
              <pattern
                id="wrap-pinstripe"
                width="14"
                height="14"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M7 0 V14"
                  stroke={selectedPaper.patternHex}
                  strokeWidth="0.8"
                  opacity="0.7"
                />
              </pattern>
              <pattern
                id="wrap-jacquard"
                width="24"
                height="24"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M12 0 L24 12 L12 24 L0 12 Z"
                  fill="none"
                  stroke={selectedPaper.patternHex}
                  strokeWidth="0.75"
                  opacity="0.65"
                />
                <circle cx="12" cy="12" r="1.4" fill={selectedPaper.patternHex} opacity="0.5" />
              </pattern>
              <pattern
                id="wrap-botanical"
                width="48"
                height="48"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M10 38 C18 28, 28 18, 38 10"
                  fill="none"
                  stroke={selectedPaper.patternHex}
                  strokeWidth="0.85"
                  opacity="0.5"
                />
                <path
                  d="M22 25 C17 20, 17 15, 22 14 C25 17, 25 22, 22 25 Z"
                  fill={selectedPaper.patternHex}
                  opacity="0.22"
                />
                <path
                  d="M28 24 C34 23, 37 26, 36 30 C32 30, 29 27, 28 24 Z"
                  fill={selectedPaper.patternHex}
                  opacity="0.22"
                />
              </pattern>

              <linearGradient id="ribbon-v-grad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor={selectedRibbon.hex} />
                <stop offset="35%" stopColor={selectedRibbon.sheenHex} />
                <stop offset="65%" stopColor={selectedRibbon.hex} />
                <stop offset="100%" stopColor={selectedRibbon.hex} stopOpacity="0.92" />
              </linearGradient>

              <linearGradient id="ribbon-h-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={selectedRibbon.hex} />
                <stop offset="38%" stopColor={selectedRibbon.sheenHex} />
                <stop offset="70%" stopColor={selectedRibbon.hex} />
                <stop offset="100%" stopColor={selectedRibbon.hex} stopOpacity="0.92" />
              </linearGradient>

              <radialGradient id="paper-vignette" cx="35%" cy="28%" r="75%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.14" />
                <stop offset="65%" stopColor="#000000" stopOpacity="0" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0.18" />
              </radialGradient>

              <radialGradient id="wax-body" cx="35%" cy="32%" r="65%">
                <stop offset="0%" stopColor={selectedWaxColor.highlightHex} />
                <stop offset="48%" stopColor={selectedWaxColor.hex} />
                <stop offset="100%" stopColor={selectedWaxColor.rimHex} />
              </radialGradient>

              <filter id="soft-drop" x="-30%" y="-30%" width="160%" height="160%">
                <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#1E1B18" floodOpacity="0.28" />
              </filter>
            </defs>

            {/* Base wrapping paper */}
            <rect width="480" height="220" fill={selectedPaper.baseHex} />
            <rect
              width="480"
              height="220"
              fill={`url(#wrap-${selectedPaper.patternType})`}
            />
            <rect width="480" height="220" fill="url(#paper-vignette)" />

            {/* Subtle paper fold seam */}
            <line
              x1="0"
              y1="26"
              x2="480"
              y2="26"
              stroke={selectedPaper.patternHex}
              strokeWidth="0.7"
              opacity="0.45"
            />
            <line
              x1="0"
              y1="194"
              x2="480"
              y2="194"
              stroke={selectedPaper.patternHex}
              strokeWidth="0.7"
              opacity="0.45"
            />

            {/* Ribbon shadows */}
            <rect x="224" y="0" width="38" height="220" fill="#000000" opacity="0.13" />
            <rect x="0" y="96" width="480" height="34" fill="#000000" opacity="0.12" />

            {/* Ribbon bands */}
            <rect x="222" y="0" width="36" height="220" fill="url(#ribbon-v-grad)" />
            <rect x="0" y="93" width="480" height="34" fill="url(#ribbon-h-grad)" />

            {/* Subtle stitched edges on ribbon */}
            <line x1="226" y1="0" x2="226" y2="220" stroke={selectedRibbon.sheenHex} strokeWidth="0.6" strokeDasharray="3 3" opacity="0.5" />
            <line x1="254" y1="0" x2="254" y2="220" stroke={selectedRibbon.sheenHex} strokeWidth="0.6" strokeDasharray="3 3" opacity="0.5" />

            {/* Soft satin ribbon loops peeking behind seal */}
            <g opacity="0.96">
              <path
                d="M240 110 C205 68, 152 80, 178 106 C194 120, 224 114, 240 110 Z"
                fill="url(#ribbon-h-grad)"
                filter="url(#soft-drop)"
              />
              <path
                d="M240 110 C275 68, 328 80, 302 106 C286 120, 256 114, 240 110 Z"
                fill="url(#ribbon-h-grad)"
                filter="url(#soft-drop)"
              />
              <path d="M232 118 L206 168 L220 162 L240 122 Z" fill={selectedRibbon.hex} />
              <path d="M248 118 L274 168 L260 162 L240 122 Z" fill={selectedRibbon.hex} />
            </g>

            {/* Center Seal: either custom melted wax seal or complimentary foil seal */}
            {value.waxSealEnabled ? (
              <g transform="translate(190, 60)" filter="url(#soft-drop)">
                {/* Organic poured wax outer rim */}
                <path
                  d="M50 8 C63 7, 74 12, 82 21 C89 29, 93 40, 91 53 C90 65, 83 76, 73 83 C63 90, 51 92, 39 90 C27 88, 17 81, 11 70 C5 59, 6 45, 11 33 C17 20, 30 9, 50 8 Z"
                  fill="url(#wax-body)"
                />
                {/* Slight outer rim ridge */}
                <circle
                  cx="50"
                  cy="49"
                  r="31"
                  fill="none"
                  stroke={selectedWaxColor.rimHex}
                  strokeWidth="3.2"
                  opacity="0.55"
                />
                {/* Recessed inner stamp well */}
                <circle
                  cx="50"
                  cy="49"
                  r="27"
                  fill={selectedWaxColor.hex}
                  stroke={selectedWaxColor.highlightHex}
                  strokeWidth="1"
                  strokeOpacity="0.45"
                />
                <circle
                  cx="50"
                  cy="49"
                  r="24.5"
                  fill="none"
                  stroke={selectedWaxColor.stampHex}
                  strokeWidth="0.7"
                  opacity="0.4"
                />
                <WaxMotifSvg
                  motif={value.waxSealMotif}
                  monogram={value.waxSealMonogram}
                  color={selectedWaxColor.stampHex}
                  highlightColor={selectedWaxColor.highlightHex}
                />
              </g>
            ) : (
              <g transform="translate(206, 76)" filter="url(#soft-drop)">
                <circle cx="34" cy="34" r="30" fill="#F8F3EC" stroke="#B5A394" strokeWidth="1.5" />
                <circle cx="34" cy="34" r="25" fill="none" stroke="#B5A394" strokeWidth="0.6" />
                <text
                  x="34"
                  y="39"
                  textAnchor="middle"
                  fill="#755B49"
                  style={{
                    fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
                    fontSize: '16px',
                    fontWeight: 600,
                    letterSpacing: '0.1em',
                  }}
                >
                  NZ
                </text>
              </g>
            )}
          </svg>
        </div>

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <p className="text-[#755B49]">
            Finishing: <span className="text-[#403027] font-medium">{previewSealLabel}</span>
          </p>
          <span className="font-display italic text-[12px] text-[#755B49]">
            NAZRANA · A Feeling, Beautifully Wrapped.
          </span>
        </div>
      </div>

      {/* 1. Wrapping Paper Selection */}
      <div className="bg-white border border-[#E6DFD5] rounded-xl p-4 sm:p-5 space-y-3">
        <div className="flex items-baseline justify-between">
          <p className="text-xs uppercase tracking-[0.14em] text-[#9C7A47] font-medium">
            01. Bespoke Wrapping Paper
          </p>
          <span className="text-[11px] text-[#755B49] tabular-nums">
            {selectedPaper.fee === 0 ? 'Included' : `+${formatINR(selectedPaper.fee)}`}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {GIFT_WRAP_PAPERS.map((paper) => {
            const active = value.paperId === paper.id;
            return (
              <button
                key={paper.id}
                type="button"
                aria-pressed={active}
                onClick={() => handlePaperSelect(paper.id)}
                className={`text-left p-3 rounded-lg border transition-colors flex items-start gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7A47] ${
                  active
                    ? 'border-[#9C7A47] bg-[#F2EDE6]/60'
                    : 'border-[#E6DFD5] bg-white hover:border-[#D4C9BA]'
                }`}
              >
                <span
                  className="w-9 h-9 rounded-md border border-[#D4C9BA] shrink-0 mt-0.5 flex items-center justify-center"
                  style={{ backgroundColor: paper.baseHex }}
                  aria-hidden="true"
                >
                  {active && (
                    <Check
                      className="w-4 h-4"
                      style={{ color: paper.textHex }}
                    />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-semibold text-[#1E1B18] truncate">
                      {paper.name}
                    </span>
                    <span className="text-[11px] text-[#755B49] font-medium tabular-nums shrink-0">
                      {paper.fee === 0 ? 'Free' : `+${formatINR(paper.fee)}`}
                    </span>
                  </span>
                  <span className="block text-[11px] text-[#6B625B] mt-0.5">
                    {paper.finish}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Silk & Velvet Ribbon Pairing */}
      <div className="bg-white border border-[#E6DFD5] rounded-xl p-4 sm:p-5 space-y-3">
        <p className="text-xs uppercase tracking-[0.14em] text-[#9C7A47] font-medium">
          02. Ribbon Finish <span className="text-[#6B625B] normal-case tracking-normal font-normal">· Complimentary</span>
        </p>

        <div className="grid grid-cols-2 gap-2.5">
          {GIFT_RIBBONS.map((ribbon) => {
            const active = value.ribbonId === ribbon.id;
            return (
              <button
                key={ribbon.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleRibbonSelect(ribbon.id)}
                className={`p-2.5 rounded-lg border transition-colors flex items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7A47] ${
                  active
                    ? 'border-[#9C7A47] bg-[#F2EDE6]/60'
                    : 'border-[#E6DFD5] bg-white hover:border-[#D4C9BA]'
                }`}
              >
                <span
                  className="w-5 h-5 rounded-full border border-[#D4C9BA] shrink-0"
                  style={{
                    background: `linear-gradient(135deg, ${ribbon.sheenHex} 0%, ${ribbon.hex} 100%)`,
                  }}
                  aria-hidden="true"
                />
                <span className="min-w-0">
                  <span className="block text-xs font-medium text-[#1E1B18] truncate">
                    {ribbon.name}
                  </span>
                  <span className="block text-[10px] text-[#6B625B] truncate">
                    {ribbon.material}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Custom Wax Seal Finishing */}
      <div className="bg-white border border-[#E6DFD5] rounded-xl p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Stamp className="w-3.5 h-3.5 text-[#9C7A47]" aria-hidden="true" />
            <p className="text-xs uppercase tracking-[0.14em] text-[#9C7A47] font-medium">
              03. Hand-Poured Wax Seal
            </p>
          </div>
          <span className="text-[11px] text-[#755B49] tabular-nums">
            {value.waxSealEnabled ? `+${formatINR(CUSTOM_WAX_SEAL_FEE)}` : 'Standard Foil'}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            aria-pressed={!value.waxSealEnabled}
            onClick={() => handleToggleWaxSeal(false)}
            className={`py-2 px-3 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
              !value.waxSealEnabled
                ? 'bg-[#1E1B18] text-[#FAF8F5] border-[#1E1B18]'
                : 'bg-[#FAF8F5] text-[#6B625B] border-[#E6DFD5] hover:text-[#1E1B18]'
            }`}
          >
            Foil Seal · Free
          </button>
          <button
            type="button"
            aria-pressed={value.waxSealEnabled}
            onClick={() => handleToggleWaxSeal(true)}
            className={`py-2 px-3 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 tabular-nums ${
              value.waxSealEnabled
                ? 'bg-[#1E1B18] text-[#FAF8F5] border-[#1E1B18]'
                : 'bg-[#FAF8F5] text-[#6B625B] border-[#E6DFD5] hover:text-[#1E1B18]'
            }`}
          >
            Custom Wax · +{formatINR(CUSTOM_WAX_SEAL_FEE)}
          </button>
        </div>

        {value.waxSealEnabled && (
          <div className="space-y-4 pt-3 border-t border-[#E6DFD5]">
            {/* Wax Color Selector */}
            <div>
              <p className="text-xs font-medium text-[#1E1B18] mb-2">
                Wax Hue <span className="text-[#6B625B] font-normal">· {selectedWaxColor.name}</span>
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {WAX_SEAL_COLORS.map((wc) => {
                  const active = value.waxSealColorId === wc.id;
                  return (
                    <button
                      key={wc.id}
                      type="button"
                      aria-label={wc.name}
                      aria-pressed={active}
                      onClick={() => handleWaxColorSelect(wc.id)}
                      className={`w-9 h-9 rounded-full transition-transform flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7A47] ${
                        active ? 'ring-2 ring-offset-2 ring-[#9C7A47] scale-105' : 'hover:scale-105'
                      }`}
                      style={{
                        background: `radial-gradient(circle at 35% 32%, ${wc.highlightHex} 0%, ${wc.hex} 55%, ${wc.rimHex} 100%)`,
                      }}
                    >
                      {active && (
                        <Check
                          className="w-3.5 h-3.5"
                          style={{ color: wc.id === 'ivory-pearl' ? '#1E1B18' : '#FAF8F5' }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Stamp Motif Selector */}
            <div>
              <p className="text-xs font-medium text-[#1E1B18] mb-2">Brass Stamp Emblem</p>
              <div className="grid grid-cols-2 gap-2">
                {WAX_SEAL_MOTIFS.map((m) => {
                  const active = value.waxSealMotif === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleMotifSelect(m.id)}
                      className={`p-2.5 rounded-lg border text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7A47] ${
                        active
                          ? 'border-[#9C7A47] bg-[#F2EDE6]/60'
                          : 'border-[#E6DFD5] bg-white hover:border-[#D4C9BA]'
                      }`}
                    >
                      <span className="block text-xs font-medium text-[#1E1B18]">{m.name}</span>
                      <span className="block text-[10px] text-[#6B625B] mt-0.5">{m.description}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Monogram Initials Input */}
            {value.waxSealMotif === 'monogram' && (
              <div>
                <label
                  htmlFor="wax-monogram"
                  className="block text-xs font-medium text-[#1E1B18] mb-1"
                >
                  Stamp Initials (1–2 letters)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    id="wax-monogram"
                    type="text"
                    maxLength={2}
                    value={value.waxSealMonogram}
                    onChange={(e) => handleMonogramChange(e.target.value)}
                    placeholder="NZ"
                    className="w-24 px-3 py-2 text-sm text-center font-display tracking-[0.18em] uppercase bg-[#F8F3EC] border border-[#E9DCCB] rounded-lg text-[#403027] focus:outline-none focus:border-[#755B49]"
                  />
                  <p className="text-[11px] text-[#755B49]">
                    Engraved in classic serif on our brass die before sealing your parcel.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
