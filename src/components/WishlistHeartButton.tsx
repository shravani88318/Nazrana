import React, { useEffect, useRef, useState } from 'react';
import { Heart } from 'lucide-react';

interface WishlistHeartButtonProps {
  active: boolean;
  onToggle: () => void;
  productName: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_STYLES = {
  sm: {
    button: 'w-7 h-7',
    icon: 'w-3.5 h-3.5',
  },
  md: {
    button: 'w-9 h-9',
    icon: 'w-4 h-4',
  },
  lg: {
    button: 'w-10 h-10',
    icon: 'w-[18px] h-[18px]',
  },
};

export const WishlistHeartButton: React.FC<WishlistHeartButtonProps> = ({
  active,
  onToggle,
  productName,
  size = 'md',
  className = '',
}) => {
  const [popping, setPopping] = useState(false);
  const [ringing, setRinging] = useState(false);
  const prevActiveRef = useRef(active);

  useEffect(() => {
    let popTimer: ReturnType<typeof setTimeout> | undefined;
    let ringTimer: ReturnType<typeof setTimeout> | undefined;

    if (prevActiveRef.current !== active) {
      setPopping(true);
      popTimer = setTimeout(() => setPopping(false), 450);

      if (active) {
        setRinging(true);
        ringTimer = setTimeout(() => setRinging(false), 500);
      }
      prevActiveRef.current = active;
    }

    return () => {
      if (popTimer) clearTimeout(popTimer);
      if (ringTimer) clearTimeout(ringTimer);
    };
  }, [active]);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    e.preventDefault();
    onToggle();
  };

  const styles = SIZE_STYLES[size];

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={active}
      aria-label={active ? `Remove ${productName} from wishlist` : `Save ${productName} to wishlist`}
      title={active ? 'Remove from Wishlist' : 'Add to Wishlist'}
      className={`group relative inline-flex items-center justify-center rounded-full bg-white/95 backdrop-blur-[2px] border shadow-sm transition-all duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF0000] cursor-pointer ${
        active
          ? 'border-[#FF0000]/20 hover:bg-white'
          : 'border-[#E9DCCB]/90 hover:border-[#B5A394] hover:bg-white'
      } ${styles.button} ${className}`}
    >
      {ringing && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#FF0000]/70 animate-wishlist-ring"
        />
      )}
      <Heart
        className={`${styles.icon} transition-colors duration-200 ${
          popping ? 'animate-wishlist-pop' : ''
        } ${
          active
            ? 'text-[#FF0000] fill-[#FF0000]'
            : 'text-[#8C7E73] fill-transparent group-hover:text-[#403027]'
        }`}
        strokeWidth={active ? 2 : 1.75}
      />
    </button>
  );
};
