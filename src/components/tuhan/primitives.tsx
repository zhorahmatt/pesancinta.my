import { Fragment, type ComponentPropsWithoutRef, type ElementType } from 'react';
import { getTksPhotoSources, tksContent, tksLocales, type TksLocale, type TksPhoto } from '../../content/tuhanKenapaSaya';

type TksImageProps = Omit<ComponentPropsWithoutRef<'img'>, 'src' | 'srcSet' | 'alt' | 'width' | 'height'> & {
  photo: TksPhoto;
  sizes: string;
  eager?: boolean;
  /** For images whose meaning is already carried by nearby text or a button label. */
  decorative?: boolean;
};

export function TksImage({ photo, sizes, eager = false, decorative = false, ...props }: TksImageProps) {
  const { src, srcSet, width, height } = getTksPhotoSources(photo);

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
  id?: string;
};

// A heading rendered as masked words for a staggered reveal. The sentence is
// exposed once through aria-label; the split words are hidden from assistive
// technology so they are not read out one at a time.
export function SplitWords({ as: Tag = 'h2', text, className, id }: SplitWordsProps) {
  const words = text.split(/\s+/).filter(Boolean);

  return (
    <Tag className={className} aria-label={text} id={id} data-tks-words>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="tks-word-mask" aria-hidden="true">
            <span className="tks-word" data-tks-word>
              {word}
            </span>
          </span>
          {/* Spaces sit outside the masks: an inline-block drops a trailing space. */}
          {index < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Tag>
  );
}

export function Eyebrow({ children, index }: { children: string; index?: string }) {
  return (
    <p className="tks-eyebrow" data-tks-reveal>
      {index && <span className="tks-eyebrow-index">{index}</span>}
      <span>{children}</span>
    </p>
  );
}

export function ArrowIcon({ direction = 'right' }: { direction?: 'right' | 'down' | 'left' }) {
  const rotation = direction === 'down' ? 'rotate(90 12 12)' : direction === 'left' ? 'rotate(180 12 12)' : undefined;

  return (
    <svg className="tks-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <g transform={rotation}>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </g>
    </svg>
  );
}

type LanguageToggleProps = {
  locale: TksLocale;
  label: string;
  onChange: (locale: TksLocale) => void;
};

export function TksLanguageToggle({ locale, label, onChange }: LanguageToggleProps) {
  return (
    <div className="tks-lang" role="group" aria-label={label}>
      {tksLocales.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={code === locale}
          aria-label={`${code.toUpperCase()} – ${tksContent[code].localeName}`}
          title={tksContent[code].localeName}
          onClick={() => onChange(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export function TksLogo({ href, label, lazy = false }: { href: string; label: string; lazy?: boolean }) {
  return (
    <a className="tks-logo" href={href} aria-label={label}>
      <img src="/tuhan-kenapa-saya/pesancinta-logo.png" alt="Pesan Cinta" width="480" height="203" loading={lazy ? 'lazy' : undefined} />
    </a>
  );
}
