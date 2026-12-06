import type { ComponentPropsWithoutRef, ElementType } from 'react';
import { getPhotoSources, type DtrPhoto } from '../../content/disconnectToReconnect';

type DtrImageProps = Omit<ComponentPropsWithoutRef<'img'>, 'src' | 'srcSet' | 'alt' | 'width' | 'height'> & {
  photo: DtrPhoto;
  sizes: string;
  eager?: boolean;
  /** Decorative duplicates (e.g. the lightbox trigger already names the photo). */
  decorative?: boolean;
};

export function DtrImage({ photo, sizes, eager = false, decorative = false, ...props }: DtrImageProps) {
  const { src, srcSet, width, height } = getPhotoSources(photo);

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      width={width}
      height={height}
      alt={decorative ? '' : photo.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : undefined}
      {...props}
    />
  );
}

type SplitWordsProps = {
  as?: ElementType;
  text: string;
  className?: string;
  /** Attribute placed on each animated word so the motion layer can target it. */
  wordAttr?: string;
  id?: string;
};

// Renders a heading as masked words for staggered reveals. The full sentence is
// exposed once through aria-label; the split words are hidden from assistive
// technology so they are not read out one by one.
export function SplitWords({ as: Tag = 'h2', text, className, wordAttr = 'data-dtr-word', id }: SplitWordsProps) {
  const words = text.split(/\s+/).filter(Boolean);

  return (
    <Tag className={className} aria-label={text} id={id} data-dtr-words>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="dtr-word-mask" aria-hidden="true">
          <span className="dtr-word" {...{ [wordAttr]: '' }}>
            {word}
          </span>
          {index < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}

export function Eyebrow({ children, index }: { children: string; index?: string }) {
  return (
    <p className="dtr-eyebrow" data-dtr-reveal>
      {index && <span className="dtr-eyebrow-index">{index}</span>}
      <span>{children}</span>
    </p>
  );
}

export function ArrowIcon({ direction = 'right' }: { direction?: 'right' | 'down' | 'left' }) {
  const rotation = direction === 'down' ? 'rotate(90 12 12)' : direction === 'left' ? 'rotate(180 12 12)' : undefined;

  return (
    <svg className="dtr-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <g transform={rotation}>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </g>
    </svg>
  );
}
