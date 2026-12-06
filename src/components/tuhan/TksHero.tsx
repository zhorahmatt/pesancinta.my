import { Fragment } from 'react';
import { tksPhotos, type TksContent, type TksLocale } from '../../content/tuhanKenapaSaya';
import { trackCtaClick } from '../../lib/tracking';
import { ArrowIcon, TksImage, TksLanguageToggle, TksLogo } from './primitives';

type TksHeroProps = {
  content: TksContent['hero'];
  homeLabel: string;
  locale: TksLocale;
  languageLabel: string;
  onLocaleChange: (locale: TksLocale) => void;
};

export function TksHero({ content, homeLabel, locale, languageLabel, onLocaleChange }: TksHeroProps) {
  const [first, second] = content.titleLines;

  return (
    <header className="tks-hero" data-hero>
      <div className="tks-hero-media" data-hero-media>
        <TksImage photo={tksPhotos.hero} sizes="100vw" eager className="tks-hero-img" data-hero-img />
      </div>
      {/* The spotlight: a dark veil with a soft opening over the stage screen. */}
      <div className="tks-hero-dark" aria-hidden="true" data-hero-dark />
      <div className="tks-hero-shade" aria-hidden="true" />

      <div className="tks-hero-inner" data-hero-content>
        <div className="tks-hero-top" data-hero-top>
          <TksLogo href={`/?lang=${locale}`} label={homeLabel} />
          <TksLanguageToggle locale={locale} label={languageLabel} onChange={onLocaleChange} />
        </div>

        <div className="tks-hero-main">
          <div className="tks-hero-kicker-row" data-hero-kicker>
            <p className="tks-hero-kicker">{content.kicker}</p>
            <p className="tks-status">
              <span className="tks-status-dot" aria-hidden="true" />
              {content.status}
            </p>
          </div>
          <h1 className="tks-hero-title" aria-label={`${first} ${second}?`}>
            <span className="tks-hero-line" aria-hidden="true">
              <span className="tks-word-mask">
                <span className="tks-word" data-hero-word>
                  {first}
                </span>
              </span>
            </span>
            <span className="tks-hero-line" aria-hidden="true">
              {second.split(' ').map((word, index, words) => (
                <Fragment key={word}>
                  <span className="tks-word-mask">
                    <span className="tks-word" data-hero-word>
                      {word}
                    </span>
                  </span>
                  {/* Spaces sit outside the masks: an inline-block drops a trailing space. */}
                  {index < words.length - 1 ? ' ' : null}
                </Fragment>
              ))}
              <span className="tks-hero-mark" data-hero-mark>
                ?
              </span>
            </span>
          </h1>
          <p className="tks-hero-sub" data-hero-sub>
            {content.subheadline}
          </p>
        </div>

        <div className="tks-hero-bottom">
          <dl className="tks-facts">
            {content.facts.map((fact) => (
              <div key={fact.label} data-hero-fact>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
          <div className="tks-hero-actions">
            <a
              className="tks-button tks-button-primary"
              href="#galeri"
              data-hero-cta
              data-tks-magnetic
              onClick={() => trackCtaClick({ location: 'tks-hero', target: 'gallery' })}
            >
              {content.primaryCta}
              <ArrowIcon direction="down" />
            </a>
            <a
              className="tks-button tks-button-ghost"
              href="#malam-itu"
              data-hero-cta
              onClick={() => trackCtaClick({ location: 'tks-hero', target: 'story' })}
            >
              {content.secondaryCta}
              <ArrowIcon direction="down" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
