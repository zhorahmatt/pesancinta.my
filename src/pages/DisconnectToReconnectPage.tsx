import { useCallback, useEffect, useRef, useState } from 'react';
import { DtrClosing, DtrFooter } from '../components/disconnect/DtrClosing';
import { DtrFaces, DtrGallery } from '../components/disconnect/DtrGallery';
import { DtrHero } from '../components/disconnect/DtrHero';
import { DtrManifesto, DtrStage, DtrStory } from '../components/disconnect/DtrStory';
import { useDtrMotion } from '../components/disconnect/useDtrMotion';
import { dtrContent, dtrDefaultLocale, dtrLocales, type DtrLocale } from '../content/disconnectToReconnect';
import { upcomingEventsWhatsAppUrl } from '../content/upcomingEventsContact';
import '../components/disconnect/disconnect.css';

const localeStorageKey = 'disconnect-to-reconnect-locale';
const pageTitle = 'Disconnect to Reconnect — Sharing Time Malaysia | Pesan Cinta';

function isDtrLocale(value: string | null | undefined): value is DtrLocale {
  return !!value && (dtrLocales as readonly string[]).includes(value);
}

// ?lang=id wins (shareable links), then the last choice, then Bahasa Melayu.
function getInitialLocale(): DtrLocale {
  if (typeof window === 'undefined') return dtrDefaultLocale;

  const requested = new URLSearchParams(window.location.search).get('lang');
  if (isDtrLocale(requested)) return requested;

  try {
    const stored = window.localStorage.getItem(localeStorageKey);
    return isDtrLocale(stored) ? stored : dtrDefaultLocale;
  } catch {
    return dtrDefaultLocale;
  }
}

export function DisconnectToReconnectPage() {
  const [locale, setLocale] = useState<DtrLocale>(getInitialLocale);
  const rootRef = useRef<HTMLDivElement>(null);
  const lenisRef = useDtrMotion(rootRef, locale);
  const content = dtrContent[locale];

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
    <div className="dtr" ref={rootRef}>
      <a className="dtr-skip" href="#rekap">
        {content.recapLabel}
      </a>
      <div className="dtr-page-thread" aria-hidden="true">
        <span data-page-thread />
      </div>

      <DtrHero
        content={content.hero}
        homeLabel={content.homeLabel}
        upcomingHref={upcomingEventsWhatsAppUrl}
        locale={locale}
        languageLabel={content.languageLabel}
        onLocaleChange={setLocale}
      />
      <main id="rekap">
        <DtrManifesto content={content.manifesto} />
        <DtrStory content={content.story} />
        <DtrStage content={content.stage} />
        <DtrFaces content={content.faces} />
        <DtrGallery content={content.gallery} onLightboxChange={handleLightboxChange} />
        <DtrClosing content={content.closing} upcomingHref={upcomingEventsWhatsAppUrl} homeHref={`/?lang=${locale}`} />
      </main>
      <DtrFooter
        content={content.footer}
        locale={locale}
        homeLabel={content.homeLabel}
        languageLabel={content.languageLabel}
        onLocaleChange={setLocale}
      />
    </div>
  );
}
