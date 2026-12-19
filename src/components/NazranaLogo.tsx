import React from 'react';

interface NazranaLogoProps {
  variant?: 'header' | 'hero' | 'footer' | 'light' | 'compact';
  showTagline?: boolean;
  align?: 'left' | 'center';
  className?: string;
}

export const NazranaLogo: React.FC<NazranaLogoProps> = ({
  variant = 'header',
  showTagline = false,
  align = 'left',
  className = '',
}) => {
  const isLight = variant === 'light';
  const alignClass = align === 'center' ? 'items-center text-center' : 'items-start text-left';

  const primarySize =
    variant === 'hero'
      ? 'text-5xl sm:text-6xl tracking-[0.22em]'
      : variant === 'footer'
      ? 'text-2xl tracking-[0.22em]'
      : variant === 'compact'
      ? 'text-lg tracking-[0.2em]'
      : 'text-[22px] tracking-[0.2em]';

  const hindiSize =
    variant === 'hero'
      ? 'text-base sm:text-lg tracking-[0.12em]'
      : variant === 'compact'
      ? 'text-[10px]'
      : 'text-[11px] tracking-[0.1em]';

  const primaryColor = isLight ? 'text-[#F8F3EC]' : 'text-[#403027]';
  const hindiColor = isLight ? 'text-[#E9DCCB]/85' : 'text-[#755B49]';
  const taglineColor = isLight ? 'text-[#D9B7B0]' : 'text-[#755B49]';

  return (
    <span className={`inline-flex flex-col leading-none ${alignClass} ${className}`}>
      <span className={`font-display font-medium uppercase ${primarySize} ${primaryColor}`}>
        NAZRANA
      </span>
      <span
        className={`font-devanagari font-normal mt-0.5 ${hindiSize} ${hindiColor}`}
        lang="hi"
      >
        नज़राना
      </span>
      {showTagline && (
        <span
          className={`font-display italic tracking-[0.04em] mt-2 ${
            variant === 'hero' ? 'text-lg sm:text-xl' : 'text-xs'
          } ${taglineColor}`}
        >
          A Feeling, Beautifully Wrapped.
        </span>
      )}
    </span>
  );
};
