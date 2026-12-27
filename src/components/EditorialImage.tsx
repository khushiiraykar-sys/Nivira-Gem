import { useState } from 'react';
import { Gem } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  variant?: 'light' | 'dark';
  fallbackLabel?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  variant = 'light',
  fallbackLabel,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 p-6 text-center ${
          variant === 'dark'
            ? 'bg-gradient-to-br from-[#192642] via-[#111D35] to-[#0D1528] text-antique-champagne'
            : 'bg-gradient-to-br from-[#FEFCF8] via-[#F4F0E8] to-[#EAE1D8] text-light-secondary'
        } ${className}`}
      >
        <Gem className="h-7 w-7 opacity-80" strokeWidth={1.25} aria-hidden="true" />
        <span className="font-display text-title-lg tracking-wide">
          {fallbackLabel || 'Nivira Gems Archive'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
