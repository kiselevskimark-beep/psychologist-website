import { useEffect, useRef, useState } from 'react';
import { photos, type PhotoKey } from '../content/images';
import { useI18n } from '../lib/i18n';

type Props = { name: PhotoKey; className?: string; sizes?: string; priority?: boolean; decorative?: boolean };

export function Photo({ name, className = '', sizes = '100vw', priority, decorative }: Props) {
  const { lang } = useI18n();
  const photo: import('../content/images').Photo = photos[name];
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth === 0) setFailed(true);
  }, []);
  const remote = photo.src.startsWith('https://images.unsplash.com');
  const sized = (w: number) => `${photo.src}?auto=format&fit=crop&q=75&w=${w}`;
  return (
    <div className={`photo ${className}`} style={{ backgroundImage: `url(${photo.fallback})` }}
      {...(failed && !decorative ? { role: 'img', 'aria-label': photo.alt[lang] } : {})}>
      {!failed && (
        <img
          ref={ref}
          src={remote ? sized(1400) : photo.src}
          srcSet={remote ? [600, 900, 1400, 2000].map((w) => `${sized(w)} ${w}w`).join(', ') : undefined}
          sizes={remote ? sizes : undefined}
          alt={decorative ? '' : photo.alt[lang]}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          style={{ objectPosition: photo.position }}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
