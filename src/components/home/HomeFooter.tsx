import {
  homeSectionOrder,
  homeSectionPaths,
  type HomeLocale,
  type HomePageContent,
} from '../../content/pesanCintaHome';
import { getNavigationLabel } from './homeUtils';
import { HomeLanguageToggle, HomeLogo, SplitWords } from './primitives';

type HomeFooterProps = {
  content: HomePageContent;
  locale: HomeLocale;
  onLocaleChange: (locale: HomeLocale) => void;
  /** On the home page the links scroll to their section instead of leaving it. */
  isHome?: boolean;
};

export function HomeFooter({ content, locale, onLocaleChange, isHome = false }: HomeFooterProps) {
  const { footer } = content;

  return (
    <footer className="pc-footer" data-footer>
      <div className="pc-wrap">
        <SplitWords className="pc-footer-statement" text={footer.statement} />

        <div className="pc-footer-grid">
          <div className="pc-footer-brand" data-pc-reveal>
            <HomeLogo href={isHome ? '#utama' : `/?lang=${locale}`} lazy />
            <span className="pc-footer-divider" aria-hidden="true" />
            <figure className="pc-footer-partner">
              <figcaption>{footer.partnerLabel}</figcaption>
              <img src="/home/startupglobal.png" alt="Start-Up Global" width="360" height="229" loading="lazy" />
            </figure>
          </div>

          <nav className="pc-footer-nav" aria-label={footer.navLabel} data-pc-reveal>
            <p>{footer.navLabel}</p>
            <ul>
              {homeSectionOrder.map((section) => (
                <li key={section}>
                  <a href={isHome ? `#${section}` : `${homeSectionPaths[section]}?lang=${locale}`}>
                    {getNavigationLabel(content, section)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="pc-footer-bottom">
          <p>{footer.copyright}</p>
          <a className="pc-footer-ssm" href="/uploads/ssm.pdf" target="_blank" rel="noopener noreferrer">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
              <path d="M14 2v6h6" />
            </svg>
            {footer.ssmLabel}
          </a>
          <HomeLanguageToggle locale={locale} label={content.languageLabel} onChange={onLocaleChange} />
        </div>
      </div>
    </footer>
  );
}
