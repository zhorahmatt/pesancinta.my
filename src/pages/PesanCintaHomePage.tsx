import { useCallback, useEffect, useRef, useState } from 'react';
import { HomeActivities } from '../components/home/HomeActivities';
import { HomeFooter } from '../components/home/HomeFooter';
import { HomeHeader } from '../components/home/HomeHeader';
import { HomeHero } from '../components/home/HomeHero';
import { HomeAbout, HomeMissions, HomeTeam } from '../components/home/HomeStory';
import { getNavigationLabel } from '../components/home/homeUtils';
import { useHomeMotion } from '../components/home/useHomeMotion';
import {
  defaultHomeLocale,
  homeLocales,
  type HomeLocale,
  type HomePageContent,
  type HomeSectionKey,
} from '../content/pesanCintaHome';
import '../components/home/home.css';

const localeStorageKey = 'pesan-cinta-home-locale';
const homeTitle = 'Pesan Cinta';

function isHomeLocale(value: string | null): value is HomeLocale {
  return value !== null && value in homeLocales;
}

// ?lang=ms wins (shareable links), then the last choice, then Bahasa Indonesia.
function getInitialLocale(): HomeLocale {
  if (typeof window === 'undefined') return defaultHomeLocale;

  const requestedLocale = new URLSearchParams(window.location.search).get('lang');
  if (isHomeLocale(requestedLocale)) return requestedLocale;

  try {
    const storedLocale = window.localStorage.getItem(localeStorageKey);
    return isHomeLocale(storedLocale) ? storedLocale : defaultHomeLocale;
  } catch {
    return defaultHomeLocale;
  }
}

function useHomeLocale() {
  const [locale, setLocale] = useState<HomeLocale>(getInitialLocale);

  useEffect(() => {
    document.documentElement.lang = locale;

    try {
      window.localStorage.setItem(localeStorageKey, locale);
    } catch {
      // The page remains fully usable when browser storage is unavailable.
    }
  }, [locale]);

  return [locale, setLocale] as const;
}

// Shared by the home page and the standalone section pages: one root, one
// motion system, and a modal menu that holds the page still while it is open.
function useHomePage() {
  const [locale, setLocale] = useHomeLocale();
  const rootRef = useRef<HTMLDivElement>(null);
  const lenisRef = useHomeMotion(rootRef, locale);

  const handleMenuChange = useCallback(
    (isOpen: boolean) => {
      if (isOpen) lenisRef.current?.stop();
      else lenisRef.current?.start();
    },
    [lenisRef],
  );

  return { locale, setLocale, rootRef, handleMenuChange, content: homeLocales[locale] };
}

type SectionProps = {
  content: HomePageContent;
  locale: HomeLocale;
};

const sectionComponents: Record<HomeSectionKey, (props: SectionProps) => React.JSX.Element> = {
  tentang: HomeAbout,
  tim: HomeTeam,
  misi: HomeMissions,
  kegiatan: HomeActivities,
};

export function PesanCintaHomePage() {
  // The home page keeps the descriptive <title> written in index.html.
  const { locale, setLocale, rootRef, handleMenuChange, content } = useHomePage();

  return (
    <div className="pesan-cinta-page" ref={rootRef}>
      <a className="pc-skip" href="#isi">
        {content.skipLabel}
      </a>
      <HomeHeader content={content} locale={locale} onLocaleChange={setLocale} onMenuChange={handleMenuChange} />

      <main id="isi">
        <HomeHero content={content.hero} />
        <HomeAbout content={content} />
        <HomeTeam content={content} />
        <HomeMissions content={content} />
        <HomeActivities content={content} locale={locale} />
      </main>

      <HomeFooter content={content} locale={locale} onLocaleChange={setLocale} isHome />
    </div>
  );
}

export function PesanCintaSectionPage({ section }: { section: HomeSectionKey }) {
  const { locale, setLocale, rootRef, handleMenuChange, content } = useHomePage();
  const SectionContent = sectionComponents[section];

  useEffect(() => {
    document.title = `${getNavigationLabel(content, section)} · ${homeTitle}`;
  }, [content, section]);

  return (
    <div className={`pesan-cinta-page pc-section-page pc-section-page-${section}`} ref={rootRef}>
      <a className="pc-skip" href="#isi">
        {content.skipLabel}
      </a>
      <HomeHeader
        content={content}
        locale={locale}
        onLocaleChange={setLocale}
        activeSection={section}
        onMenuChange={handleMenuChange}
      />

      <main id="isi">
        <SectionContent content={content} locale={locale} />
      </main>

      <HomeFooter content={content} locale={locale} onLocaleChange={setLocale} />
    </div>
  );
}
