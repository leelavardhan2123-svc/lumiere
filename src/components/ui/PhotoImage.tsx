import { useState } from 'react';
import { Camera } from 'lucide-react';
import { photoSrc, type LikkithaPhoto } from '../../data/likkithaPhotos';

interface PhotoImageProps {
  photo: LikkithaPhoto;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
}

/**
 * Renders a photograph with a graceful loading shimmer and an
 * elegant placeholder fallback if the file has not been uploaded yet.
 * Original image quality is never altered — no filters, no face edits.
 */
export default function PhotoImage({
  photo,
  className = '',
  imgClassName = '',
  eager = false,
}: PhotoImageProps) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'failed'>('loading');

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {status === 'loading' && (
        <div
          className="absolute inset-0 animate-pulse"
          style={{
            background:
              'linear-gradient(135deg, var(--surface-strong), var(--surface), var(--surface-strong))',
          }}
          aria-hidden
        />
      )}

      {status !== 'failed' && (
        <img
          src={photoSrc(photo)}
          alt={photo.caption ?? 'A photograph of Likkitha'}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('failed')}
          className={`h-full w-full object-cover transition-[opacity,transform] duration-700 ease-out ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}

      {status === 'failed' && (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-3 px-4 text-center"
          style={{
            background:
              'radial-gradient(circle at 30% 25%, rgba(216,189,138,0.16), transparent 55%), radial-gradient(circle at 75% 80%, rgba(185,172,212,0.14), transparent 50%), var(--bg-soft)',
          }}
          aria-label="Photograph placeholder"
        >
          <Camera className="h-5 w-5 text-[var(--gold)] opacity-70" strokeWidth={1.2} />
          <p className="font-display text-sm tracking-[0.28em] text-[var(--gold)]">
            {photo.category.toUpperCase()}
          </p>
          <p className="max-w-[16rem] font-sans text-[0.62rem] leading-relaxed tracking-[0.18em] text-[var(--text-faint)] uppercase">
            {photo.filename}
          </p>
          <p className="font-sans text-[0.6rem] tracking-[0.14em] text-[var(--text-faint)]">
            awaiting photograph
          </p>
        </div>
      )}
    </div>
  );
}
