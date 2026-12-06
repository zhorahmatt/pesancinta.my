import { tksPhotos, type TksContent, type TksLocale } from '../../content/tuhanKenapaSaya';
import { homeSectionOrder, homeSectionPaths, type HomeSectionKey } from '../../content/pesanCintaHome';
import { trackCtaClick } from '../../lib/tracking';
import { ArrowIcon, SplitWords, TksImage, TksLanguageToggle, TksLogo } from './primitives';

type TksClosingProps = {
  content: TksContent['closing'];
  upcomingHref: string;
  previousRecapHref: string;
  homeHref: string;
};

// The page ends in daylight: the night background fades into a warm, pale
// morning and the team photo sits across that horizon.
export function TksClosing({ content, upcomingHref, previousRecapHref, homeHref }: TksClosingProps) {
  return (
    <section className="tks-closing" data-closing aria-labelledby="tks-closing-title">
      <div className="tks-wrap tks-closing-inner">
        <figure className="tks-closing-media" data-closing-media>
          <TksImage photo={tksPhotos.closing} sizes="(min-width: 1280px) 1100px, 100vw" />
        </figure>

        <p className="tks-eyebrow" data-tks-reveal>
          <span>{content.eyebrow}</span>
        </p>
        <SplitWords className="tks-h2 tks-closing-title" text={content.headline} id="tks-closing-title" />
        <p className="tks-body tks-closing-text" data-tks-reveal>
          {content.text}
        </p>
        <div className="tks-closing-actions" data-tks-group>
          <a
            className="tks-button tks-button-ink"
            href={upcomingHref}
            target="_blank"
            rel="noopener noreferrer"
            data-tks-item
            data-tks-magnetic
            onClick={() => trackCtaClick({ location: 'tks-closing', target: 'upcoming-events' })}
          >
            {content.primaryCta}
            <ArrowIcon />
          </a>
          <a
            className="tks-button tks-button-outline"
            href={previousRecapHref}
            data-tks-item
            onClick={() => trackCtaClick({ location: 'tks-closing', target: 'disconnect-to-reconnect' })}
          >
            {content.secondaryCta}
            <ArrowIcon />
          </a>
          <a
            className="tks-link"
            href={homeHref}
            data-tks-item
            onClick={() => trackCtaClick({ location: 'tks-closing', target: 'home' })}
          >
            {content.homeCta}
            <ArrowIcon />
          </a>
        </div>
      </div>
    </section>
  );
}

const footerLinkLabels: Record<TksLocale, Record<HomeSectionKey, string>> = {
  ms: { tentang: 'Tentang', tim: 'Pasukan', misi: 'Misi', kegiatan: 'Aktiviti' },
  id: { tentang: 'Tentang', tim: 'Tim', misi: 'Misi', kegiatan: 'Kegiatan' },
};

type TksFooterProps = {
  content: TksContent['footer'];
  locale: TksLocale;
  homeLabel: string;
  languageLabel: string;
  onLocaleChange: (locale: TksLocale) => void;
};

export function TksFooter({ content, locale, homeLabel, languageLabel, onLocaleChange }: TksFooterProps) {
  return (
    <footer className="tks-footer" data-tks-footer>
      <div className="tks-wrap tks-footer-inner">
        <TksLogo href={`/?lang=${locale}`} label={homeLabel} lazy />
        <nav aria-label="Pesan Cinta">
          <ul className="tks-footer-links">
            {homeSectionOrder.map((section) => (
              <li key={section}>
                <a href={`${homeSectionPaths[section]}?lang=${locale}`}>{footerLinkLabels[locale][section]}</a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="tks-footer-credit">{content.credit}</p>
        <div className="tks-footer-meta">
          <TksLanguageToggle locale={locale} label={languageLabel} onChange={onLocaleChange} />
          <p className="tks-footer-copy">{content.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
