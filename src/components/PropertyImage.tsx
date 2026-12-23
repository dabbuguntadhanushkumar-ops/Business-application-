import React, { useState } from 'react';
import { Building2 } from 'lucide-react';

interface PropertyImageProps {
  src: string;
  alt: string;
  className?: string;
}

export const PropertyImage: React.FC<PropertyImageProps> = ({
  src,
  alt,
  className = 'w-full h-48 object-cover',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} bg-gradient-to-br from-light-primary-container via-light-primary to-light-primary-container flex flex-col items-center justify-center gap-2 text-light-on-primary-container px-4 text-center`}
      >
        <Building2 className="w-8 h-8 text-gold" aria-hidden="true" />
        <span className="font-label text-xs text-light-on-primary/90 truncate max-w-full">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
