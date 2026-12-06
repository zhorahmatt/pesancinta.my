import { Fragment } from 'react';
import type { HomePageContent } from '../../content/pesanCintaHome';
import { trackCtaClick } from '../../lib/tracking';
import { ArrowIcon, HomeImage, ScrubWords } from './primitives';

// The hero is a doorway. A photo of a full room sits behind an arched door
// next to the headline; scrolling opens the door until the room fills the
// screen and the brand statement is read over it. Without motion the same
// parts simply stack: headline, door, statement.
export function HomeHero({ content }: { content: HomePageContent['hero'] }) {
  const words = content.headline.split(/\s+/).filter(Boolean);

  return (
    <section id="utama" className="pc-hero" data-hero aria-labelledby="pc-hero-title">
      <div className="pc-hero-stage" data-hero-stage>
        <div className="pc-hero-copy" data-hero-copy>
          <p className="pc-pill" data-hero-item>
            <span className="pc-pill-dot" aria-hidden="true" />
            {content.label}
          </p>

          <h1 id="pc-hero-title" className="pc-hero-title" aria-label={content.headline}>
            {words.map((word, index) => (
              <Fragment key={`${word}-${index}`}>
                <span className="pc-word-mask" aria-hidden="true">
                  <span className={`pc-word${word === content.emphasis ? ' pc-word-emphasis' : ''}`} data-hero-word>
                    {word}
                  </span>
                </span>
                {index < words.length - 1 ? ' ' : null}
              </Fragment>
            ))}
          </h1>

          <p className="pc-hero-lead" data-hero-item>
            {content.summary}
          </p>

          <div className="pc-hero-actions" data-hero-item>
            <a
              className="pc-button pc-button-primary"
              href={content.cta.href}
              data-pc-magnetic
              onClick={() => trackCtaClick({ location: 'home-hero', target: content.cta.trackingTarget })}
            >
              {content.cta.label}
              <ArrowIcon direction="down" />
            </a>
            <a
              className="pc-button pc-button-ghost"
              href={content.secondaryCta.href}
              onClick={() => trackCtaClick({ location: 'home-hero', target: content.secondaryCta.trackingTarget })}
            >
              {content.secondaryCta.label}
            </a>
          </div>
        </div>

        <div className="pc-door" data-door>
          <div className="pc-door-media" data-door-media>
            <HomeImage
              src={content.media.src}
              alt={content.media.alt}
              sizes="(min-width: 1024px) 100vw, 92vw"
              priority
              data-door-img
            />
            <div className="pc-door-shade" data-door-shade aria-hidden="true" />
          </div>

          {content.cards.map((card, index) => (
            <figure key={card.src} className={`pc-hero-card pc-hero-card-${index + 1}`} data-hero-card>
              <div className="pc-hero-card-inner" data-hero-card-inner>
                <HomeImage src={card.src} alt={card.alt} sizes="(min-width: 1024px) 14vw, 30vw" eager />
              </div>
            </figure>
          ))}
        </div>

        <div className="pc-manifesto" data-manifesto>
          <p className="pc-manifesto-label" data-manifesto-label>
            {content.manifestoLabel}
          </p>
          <p className="pc-manifesto-text" lang="en">
            <ScrubWords text={content.manifesto} wordAttribute="data-manifesto-word" />
          </p>
        </div>

        <p className="pc-scroll-hint" data-hero-hint aria-hidden="true">
          <span className="pc-scroll-hint-line" />
          {content.scrollHint}
        </p>
      </div>
    </section>
  );
}
