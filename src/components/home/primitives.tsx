import { Fragment, type ComponentPropsWithoutRef, type ElementType } from 'react';
import { homeLocaleOrder, homeLocales, type HomeLocale } from '../../content/pesanCintaHome';
import { getHomeImageSources } from './homeUtils';

type HomeImageProps = Omit<ComponentPropsWithoutRef<'img'>, 'src' | 'srcSet'> & {
  src: string;
  alt: string;
  sizes: string;
  /** Loads with the page instead of waiting until it is near the viewport. */
  eager?: boolean;
  /** Only for the one image that is likely to be the largest paint. */
  priority?: boolean;
};

export function HomeImage({ src, alt, sizes, eager = false, priority = false, ...props }: HomeImageProps) {
  const sources = getHomeImageSources(src);

  return (
    <img
      {...sources}
      sizes={sources.srcSet ? sizes : undefined}
      alt={alt}
      loading={eager || priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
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
    <Tag className={className} aria-label={text} id={id} data-pc-words>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="pc-word-mask" aria-hidden="true">
            <span className="pc-word" data-pc-word>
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

// Running text whose words light up as the reader scrolls. The words stay
// plain inline spans, so the sentence still reads as one piece of text.
export function ScrubWords({ text, wordAttribute }: { text: string; wordAttribute: string }) {
  const words = text.split(/\s+/).filter(Boolean);

  return (
    <>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span {...{ [wordAttribute]: '' }}>{word}</span>
          {index < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </>
  );
}

export function Kicker({ children, tone = 'light' }: { children: string; tone?: 'light' | 'ink' }) {
  return (
    <p className={`pc-kicker${tone === 'ink' ? ' pc-kicker-ink' : ''}`} data-pc-reveal>
      <span className="pc-kicker-rule" aria-hidden="true" />
      {children}
    </p>
  );
}

export function ArrowIcon({ direction = 'right' }: { direction?: 'right' | 'down' | 'up-right' }) {
  const rotation = direction === 'down' ? 'rotate(90 12 12)' : direction === 'up-right' ? 'rotate(-45 12 12)' : undefined;

  return (
    <svg className="pc-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <g transform={rotation}>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </g>
    </svg>
  );
}

export function ChatIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.7-5A8.5 8.5 0 1 1 21 11.5Z" />
    </svg>
  );
}

type LanguageToggleProps = {
  locale: HomeLocale;
  label: string;
  onChange: (locale: HomeLocale) => void;
};

export function HomeLanguageToggle({ locale, label, onChange }: LanguageToggleProps) {
  return (
    <div className="pc-lang" role="group" aria-label={label}>
      {homeLocaleOrder.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={code === locale}
          aria-label={`${code.toUpperCase()} – ${homeLocales[code].languageName}`}
          title={homeLocales[code].languageName}
          onClick={() => onChange(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export function HomeLogo({ href, lazy = false }: { href: string; lazy?: boolean }) {
  return (
    <a className="pc-logo" href={href} aria-label="Pesan Cinta">
      <img src="/home/pesancinta-logo.png" alt="Pesan Cinta" width="480" height="203" loading={lazy ? 'lazy' : undefined} />
    </a>
  );
}
