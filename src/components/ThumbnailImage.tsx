import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface ThumbnailImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function ThumbnailImage({
  src,
  alt,
  className = '',
  priority = false,
}: ThumbnailImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-neutral-100 p-6 text-center text-neutral-500 ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageIcon className="h-6 w-6 stroke-[1.5]" aria-hidden="true" />
        <span className="max-w-[24ch] text-xs font-medium text-neutral-600">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
