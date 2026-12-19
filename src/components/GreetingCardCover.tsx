import React from 'react';
import { GreetingCardDesignOption } from '../types/hamper';

interface GreetingCardCoverProps {
  design: GreetingCardDesignOption;
  recipientName?: string;
  compact?: boolean;
  className?: string;
}

export const GreetingCardCover: React.FC<GreetingCardCoverProps> = ({
  design,
  recipientName,
  compact = false,
  className = '',
}) => {
  if (design.image) {
    return (
      <div
        className={`relative overflow-hidden select-none ${className}`}
        style={{ backgroundColor: design.surfaceHex }}
      >
        <img
          src={design.image}
          alt={design.name}
          className="w-full h-full object-cover"
          draggable={false}
        />
        {!compact && (
          <>
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />
            <div className="absolute inset-x-4 bottom-4 text-center pointer-events-none">
              <p className="inline-block px-3 py-1.5 rounded-md bg-white/88 backdrop-blur-[2px] border border-white/70 shadow-xs">
                <span
                  className="block font-display text-sm sm:text-base tracking-wide leading-tight"
                  style={{ color: design.textDefaultHex }}
                >
                  {design.frontCaption}
                </span>
                {recipientName?.trim() && (
                  <span className="block text-[10px] tracking-[0.16em] uppercase text-[#755B49] mt-0.5 truncate max-w-[160px]">
                    {recipientName.trim()}
                  </span>
                )}
              </p>
            </div>
          </>
        )}
      </div>
    );
  }

  // Bespoke editorial SVG/typographic card covers for the 4 minimalist/pastel/modern designs
  if (design.vectorStyle === 'minimalist') {
    return (
      <div
        className={`relative flex flex-col items-center justify-between overflow-hidden select-none p-3 sm:p-5 ${className}`}
        style={{ backgroundColor: design.surfaceHex }}
      >
        <div
          className="absolute inset-2 sm:inset-3 rounded-t-full border pointer-events-none"
          style={{ borderColor: design.borderHex }}
        />
        <span
          className={`${compact ? 'text-[7px]' : 'text-[9px]'} uppercase tracking-[0.26em] pt-2 relative z-10`}
          style={{ color: design.accentHex }}
        >
          NAZRANA
        </span>
        <div className="text-center relative z-10 px-2">
          <svg
            viewBox="0 0 60 20"
            className={`${compact ? 'w-8 mb-1' : 'w-12 mb-2'} mx-auto`}
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4 10H24M36 10H56M30 4L33 10L30 16L27 10L30 4Z"
              stroke={design.accentHex}
              strokeWidth="0.9"
            />
          </svg>
          <p
            className={`font-display ${compact ? 'text-xs' : 'text-xl sm:text-2xl'} italic leading-tight`}
            style={{ color: design.textDefaultHex }}
          >
            {design.frontCaption}
          </p>
          {!compact && recipientName?.trim() && (
            <p className="text-[10px] tracking-[0.18em] uppercase text-[#755B49] mt-2 truncate max-w-[140px] mx-auto">
              {recipientName.trim()}
            </p>
          )}
        </div>
        <span
          className={`${compact ? 'text-[6px]' : 'text-[9px]'} font-devanagari tracking-widest pb-1 relative z-10 opacity-75`}
          style={{ color: design.accentHex }}
          lang="hi"
        >
          नज़राना
        </span>
      </div>
    );
  }

  if (design.vectorStyle === 'soft-pink') {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden select-none p-3 sm:p-5 ${className}`}
        style={{
          background:
            'radial-gradient(circle at 25% 20%, #FFF7F8 0%, #F9E6EA 52%, #F1D5DB 100%)',
        }}
      >
        <div
          className="absolute inset-2 sm:inset-3 border border-double pointer-events-none"
          style={{ borderColor: '#D6ACB3' }}
        />
        <svg
          viewBox="0 0 80 80"
          className={`absolute -bottom-3 -right-3 ${compact ? 'w-14' : 'w-28'} opacity-35 pointer-events-none`}
          fill="none"
          aria-hidden="true"
        >
          <circle cx="40" cy="40" r="26" stroke="#B67D84" strokeWidth="1" />
          <path
            d="M40 16C45 28 55 34 64 40C55 46 45 52 40 64C35 52 25 46 16 40C25 34 35 28 40 16Z"
            fill="#D9B7B0"
            fillOpacity="0.4"
          />
        </svg>
        <div className="relative z-10 text-center px-2">
          <p
            className={`font-card-script ${compact ? 'text-base' : 'text-3xl sm:text-4xl'} leading-none mb-1`}
            style={{ color: design.textDefaultHex }}
          >
            {design.frontCaption}
          </p>
          {!compact && (
            <>
              <div className="w-8 h-px bg-[#C7939B] mx-auto my-2.5" />
              <p className="text-[9px] uppercase tracking-[0.22em] text-[#8E5B62]">
                {recipientName?.trim() || 'Sent with warmth'}
              </p>
            </>
          )}
        </div>
      </div>
    );
  }

  if (design.vectorStyle === 'pastel') {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden select-none p-3 sm:p-5 ${className}`}
        style={{ backgroundColor: '#FAF7F5' }}
      >
        <div
          className="absolute -top-6 -left-6 w-24 h-24 rounded-full blur-xl opacity-75 pointer-events-none"
          style={{ backgroundColor: '#E9E1F5' }}
        />
        <div
          className="absolute -bottom-6 -right-4 w-24 h-24 rounded-full blur-xl opacity-75 pointer-events-none"
          style={{ backgroundColor: '#DDE8DC' }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full blur-xl opacity-65 pointer-events-none"
          style={{ backgroundColor: '#F6DDE3' }}
        />
        <div
          className="relative z-10 border rounded-lg px-3 py-4 sm:px-5 sm:py-6 text-center bg-white/55 backdrop-blur-[2px] w-full max-w-[84%]"
          style={{ borderColor: '#E0D6E5' }}
        >
          <p
            className={`font-card-handwritten ${compact ? 'text-sm' : 'text-2xl sm:text-3xl'} leading-tight`}
            style={{ color: design.textDefaultHex }}
          >
            {design.frontCaption}
          </p>
          {!compact && (
            <p className="text-[9px] uppercase tracking-[0.2em] text-[#7B6987] mt-2 truncate">
              {recipientName?.trim() || 'A gentle note'}
            </p>
          )}
        </div>
      </div>
    );
  }

  // Modern Typography
  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden select-none p-3 sm:p-5 border ${className}`}
      style={{ backgroundColor: '#FFFFFF', borderColor: design.borderHex }}
    >
      <div className="flex items-center justify-between text-[8px] uppercase tracking-[0.22em] text-[#755B49]">
        <span>NZ</span>
        {!compact && <span>Edition 01</span>}
      </div>
      <div className="my-auto text-left">
        <p
          className={`font-sans font-semibold tracking-[-0.04em] leading-[0.95] ${
            compact ? 'text-sm' : 'text-3xl sm:text-4xl'
          }`}
          style={{ color: design.textDefaultHex }}
        >
          FOR
          <br />
          YOU.
        </p>
        {!compact && (
          <div className="mt-3 pt-2.5 border-t border-[#403027]">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#755B49] truncate">
              {recipientName?.trim() || 'A feeling, beautifully wrapped.'}
            </p>
          </div>
        )}
      </div>
      <p className={`${compact ? 'text-[6px]' : 'text-[8px]'} uppercase tracking-[0.24em] text-[#B5A394]`}>
        NAZRANA Studio
      </p>
    </div>
  );
};
