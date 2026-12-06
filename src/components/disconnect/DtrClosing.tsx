import { dtrPhotos, type DtrContent, type DtrLocale } from '../../content/disconnectToReconnect';
import { homeSectionOrder, homeSectionPaths, type HomeSectionKey } from '../../content/pesanCintaHome';
import { trackCtaClick } from '../../lib/tracking';
import { DtrLanguageToggle } from './DtrHero';
import { ArrowIcon, DtrImage, SplitWords } from './primitives';

type DtrClosingProps = {
  content: DtrContent['closing'];
  upcomingHref: string;
  homeHref: string;
};

export function DtrClosing({ content, upcomingHref, homeHref }: DtrClosingProps) {
  return (
    <section className="dtr-closing" data-closing aria-labelledby="dtr-closing-title">
      <figure className="dtr-closing-media" data-closing-media>
        <DtrImage photo={dtrPhotos.closing} sizes="100vw" className="dtr-parallax-img" data-dtr-parallax />
      </figure>
      <div className="dtr-closing-shade" aria-hidden="true" />

      <div className="dtr-wrap dtr-closing-inner">
        <p className="dtr-eyebrow" data-dtr-reveal>
          <span>{content.eyebrow}</span>
        </p>
        <SplitWords className="dtr-h2 dtr-closing-title" text={content.headline} id="dtr-closing-title" />
        <p className="dtr-body dtr-closing-text" data-dtr-reveal>
          {content.text}
        </p>
        <div className="dtr-closing-actions" data-dtr-group>
          <a
            className="dtr-button dtr-button-primary"
            href={upcomingHref}
            target="_blank"
            rel="noopener noreferrer"
            data-dtr-item
            data-dtr-magnetic
            onClick={() => trackCtaClick({ location: 'dtr-closing', target: 'upcoming-events' })}
          >
            {content.primaryCta}
            <ArrowIcon />
          </a>
          <a
            className="dtr-button dtr-button-ghost"
            href={homeHref}
            data-dtr-item
            onClick={() => trackCtaClick({ location: 'dtr-closing', target: 'home' })}
          >
            {content.secondaryCta}
            <ArrowIcon />
          </a>
        </div>
      </div>
    </section>
  );
}

const footerLinkLabels: Record<DtrLocale, Record<HomeSectionKey, string>> = {
  ms: { tentang: 'Tentang', tim: 'Pasukan', misi: 'Misi', kegiatan: 'Aktiviti' },
  id: { tentang: 'Tentang', tim: 'Tim', misi: 'Misi', kegiatan: 'Kegiatan' },
};

type DtrFooterProps = {
  content: DtrContent['footer'];
  locale: DtrLocale;
  homeLabel: string;
  languageLabel: string;
  onLocaleChange: (locale: DtrLocale) => void;
};

export function DtrFooter({ content, locale, homeLabel, languageLabel, onLocaleChange }: DtrFooterProps) {
  return (
    <footer className="dtr-footer" data-dtr-footer>
      <div className="dtr-wrap dtr-footer-inner">
        <a className="dtr-logo" href={`/?lang=${locale}`} aria-label={homeLabel}>
          <img src="/disconnect-to-reconnect/pesancinta-logo.png" alt="Pesan Cinta" width="480" height="203" loading="lazy" />
        </a>
        <nav aria-label="Pesan Cinta">
          <ul className="dtr-footer-links">
            {homeSectionOrder.map((section) => (
              <li key={section}>
                <a href={`${homeSectionPaths[section]}?lang=${locale}`}>{footerLinkLabels[locale][section]}</a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="dtr-footer-credit">{content.credit}</p>
        <div className="dtr-footer-meta">
          <DtrLanguageToggle locale={locale} label={languageLabel} onChange={onLocaleChange} />
          <p className="dtr-footer-copy">{content.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
