import { dtrContent, dtrLocales, dtrPhotos, type DtrContent, type DtrLocale } from '../../content/disconnectToReconnect';
import { trackCtaClick } from '../../lib/tracking';
import { ArrowIcon, DtrImage } from './primitives';

type DtrLanguageToggleProps = {
  locale: DtrLocale;
  label: string;
  onChange: (locale: DtrLocale) => void;
};

export function DtrLanguageToggle({ locale, label, onChange }: DtrLanguageToggleProps) {
  return (
    <div className="dtr-lang" role="group" aria-label={label}>
      {dtrLocales.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={code === locale}
          aria-label={`${code.toUpperCase()} – ${dtrContent[code].localeName}`}
          title={dtrContent[code].localeName}
          onClick={() => onChange(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

type DtrHeroProps = {
  content: DtrContent['hero'];
  homeLabel: string;
  upcomingHref: string;
  locale: DtrLocale;
  languageLabel: string;
  onLocaleChange: (locale: DtrLocale) => void;
};

export function DtrHero({ content, homeLabel, upcomingHref, locale, languageLabel, onLocaleChange }: DtrHeroProps) {
  const { first, second } = content.headline;

  return (
    <header className="dtr-hero" data-hero>
      <div className="dtr-hero-media" data-hero-bg-wrap>
        <div className="dtr-hero-mover" data-hero-mover>
          <DtrImage photo={dtrPhotos.hero} sizes="100vw" eager className="dtr-hero-img" data-hero-bg />
        </div>
      </div>
      <div className="dtr-hero-shade" aria-hidden="true" />

      <div className="dtr-hero-inner" data-hero-content>
        <div className="dtr-hero-top" data-hero-top>
          <a className="dtr-logo" href="/" aria-label={homeLabel}>
            <img src="/disconnect-to-reconnect/pesancinta-logo.png" alt="Pesan Cinta" width="480" height="203" />
          </a>
          <DtrLanguageToggle locale={locale} label={languageLabel} onChange={onLocaleChange} />
        </div>

        <div className="dtr-hero-main">
          <div className="dtr-hero-kicker-row" data-hero-kicker>
            <p className="dtr-hero-kicker">{content.kicker}</p>
            <p className="dtr-status">
              <span className="dtr-status-dot" aria-hidden="true" />
              {content.status}
            </p>
          </div>
          <h1 className="dtr-hero-title" aria-label={`${first} ${second}`}>
            <span className="dtr-hero-line" aria-hidden="true">
              {[...first].map((char, index) => (
                <span key={`${char}-${index}`} className="dtr-hero-char" data-hero-char>
                  {char}
                </span>
              ))}
            </span>
            <span className="dtr-hero-line dtr-hero-line-accent" aria-hidden="true">
              {second.split(' ').map((word, index, words) => (
                <span key={word} className="dtr-word-mask">
                  <span className="dtr-word" data-hero-word>
                    {word}
                  </span>
                  {index < words.length - 1 ? ' ' : ''}
                </span>
              ))}
            </span>
          </h1>
          <div className="dtr-thread" aria-hidden="true">
            <span data-thread-left />
            <span data-thread-right />
          </div>
          <p className="dtr-hero-sub" data-hero-sub>
            {content.subheadline}
          </p>
        </div>

        <div className="dtr-hero-bottom">
          <dl className="dtr-facts">
            {content.facts.map((fact) => (
              <div key={fact.label} data-hero-fact>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
          <div className="dtr-hero-actions">
            <a
              className="dtr-button dtr-button-primary"
              href="#galeri"
              data-hero-cta
              data-dtr-magnetic
              onClick={() => trackCtaClick({ location: 'dtr-hero', target: 'gallery' })}
            >
              {content.primaryCta}
              <ArrowIcon direction="down" />
            </a>
            <a
              className="dtr-button dtr-button-ghost"
              href={upcomingHref}
              target="_blank"
              rel="noopener noreferrer"
              data-hero-cta
              onClick={() => trackCtaClick({ location: 'dtr-hero', target: 'upcoming-events' })}
            >
              {content.secondaryCta}
              <ArrowIcon />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
