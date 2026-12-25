import { useState } from 'react';
import { Landmark } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  loading?: 'eager' | 'lazy';
}

export function EditorialImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
  loading = 'lazy',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0B192C] via-[#132844] to-[#1E3A5F] px-8 py-12 text-center text-[#FAF8F3] ${className}`}
      >
        <Landmark className="h-9 w-9 text-[#C5A467] mb-4" strokeWidth={1.3} aria-hidden="true" />
        <p className="font-serif text-2xl font-medium tracking-tight">{fallbackTitle}</p>
        {fallbackSubtitle && (
          <p className="mt-2 text-xs tracking-wide text-[#CFD8E3] max-w-xs">{fallbackSubtitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
