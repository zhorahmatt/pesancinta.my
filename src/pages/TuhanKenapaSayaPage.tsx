import { useCallback, useEffect, useRef, useState } from 'react';
import { TksClosing, TksFooter } from '../components/tuhan/TksClosing';
import { TksGallery } from '../components/tuhan/TksGallery';
import { TksHero } from '../components/tuhan/TksHero';
import { TksNight, TksQuestions } from '../components/tuhan/TksNight';
import { TksCrew, TksFloor, TksStage } from '../components/tuhan/TksStage';
import { useTksMotion } from '../components/tuhan/useTksMotion';
import { tksContent, tksDefaultLocale, tksLocales, type TksLocale } from '../content/tuhanKenapaSaya';
import { upcomingEventsWhatsAppUrl } from '../content/upcomingEventsContact';
import '../components/tuhan/tuhan.css';

const localeStorageKey = 'tuhan-kenapa-saya-locale';
const previousRecapHref = '/disconnect-to-reconnect';
const pageTitle = 'Tuhan, Kenapa Saya? — Rekap Acara | Pesan Cinta';

function isTksLocale(value: string | null | undefined): value is TksLocale {
  return !!value && (tksLocales as readonly string[]).includes(value);
}

// ?lang=id wins (shareable links), then the last choice, then Bahasa Melayu.
function getInitialLocale(): TksLocale {
  if (typeof window === 'undefined') return tksDefaultLocale;

  const requested = new URLSearchParams(window.location.search).get('lang');
  if (isTksLocale(requested)) return requested;

  try {
    const stored = window.localStorage.getItem(localeStorageKey);
    return isTksLocale(stored) ? stored : tksDefaultLocale;
  } catch {
    return tksDefaultLocale;
  }
}

export function TuhanKenapaSayaPage() {
  const [locale, setLocale] = useState<TksLocale>(getInitialLocale);
  const rootRef = useRef<HTMLDivElement>(null);
  const lenisRef = useTksMotion(rootRef, locale);
  const content = tksContent[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = pageTitle;

    try {
      window.localStorage.setItem(localeStorageKey, locale);
    } catch {
      // Ignore storage failures; the language still applies for this visit.
    }
  }, [locale]);

  // The lightbox is modal, so the page behind it must not keep scrolling.
  const handleLightboxChange = useCallback(
    (isOpen: boolean) => {
      if (isOpen) lenisRef.current?.stop();
      else lenisRef.current?.start();
    },
    [lenisRef],
  );

  return (
    <div className="tks" ref={rootRef}>
      <a className="tks-skip" href="#rekap">
        {content.skipLabel}
      </a>

      <TksHero
        content={content.hero}
        homeLabel={content.homeLabel}
        locale={locale}
        languageLabel={content.languageLabel}
        onLocaleChange={setLocale}
      />
      <main id="rekap">
        <TksQuestions content={content.questions} />
        <TksNight content={content.night} />
        <TksStage content={content.stage} />
        <TksFloor content={content.floor} />
        <TksCrew content={content.crew} />
        <TksGallery content={content.gallery} onLightboxChange={handleLightboxChange} />
        <TksClosing
          content={content.closing}
          upcomingHref={upcomingEventsWhatsAppUrl}
          previousRecapHref={`${previousRecapHref}?lang=${locale}`}
          homeHref={`/?lang=${locale}`}
        />
      </main>
      <TksFooter
        content={content.footer}
        locale={locale}
        homeLabel={content.homeLabel}
        languageLabel={content.languageLabel}
        onLocaleChange={setLocale}
      />
    </div>
  );
}
