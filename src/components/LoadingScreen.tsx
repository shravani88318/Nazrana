import React, { useEffect, useState } from 'react';
import { NazranaLogo } from './NazranaLogo';

interface LoadingScreenProps {
  visible: boolean;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ visible }) => {
  const [rendered, setRendered] = useState(visible);

  useEffect(() => {
    if (visible) {
      setRendered(true);
    } else {
      const timer = setTimeout(() => setRendered(false), 380);
      return () => clearTimeout(timer);
    }
  }, [visible]);

  if (!rendered) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading NAZRANA"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F8F3EC] transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div className="flex flex-col items-center px-6">
        <div className="w-10 h-px bg-[#D9B7B0] mb-6" aria-hidden="true" />
        <NazranaLogo variant="hero" align="center" showTagline />
        <div className="w-16 h-px bg-[#E9DCCB] mt-7 relative overflow-hidden" aria-hidden="true">
          <div className="absolute inset-y-0 left-0 w-1/2 bg-[#755B49] animate-pulse" />
        </div>
      </div>
    </div>
  );
};
