import { useEffect, useRef } from 'react';
import {
  homeSectionOrder,
  homeSectionPaths,
  type HomeLocale,
  type HomePageContent,
  type HomeSectionKey,
} from '../../content/pesanCintaHome';
import { getNavigationLabel } from './homeUtils';
import { HomeLanguageToggle, HomeLogo } from './primitives';

type HomeHeaderProps = {
  content: HomePageContent;
  locale: HomeLocale;
  onLocaleChange: (locale: HomeLocale) => void;
  /** Section pages link to standalone routes; the home page scrolls to anchors. */
  activeSection?: HomeSectionKey;
  /** The menu is modal, so the page behind it must not keep scrolling. */
  onMenuChange?: (isOpen: boolean) => void;
};

export function HomeHeader({ content, locale, onLocaleChange, activeSection, onMenuChange }: HomeHeaderProps) {
  const menuRef = useRef<HTMLDialogElement>(null);
  const isSectionPage = activeSection !== undefined;
  const navItems = homeSectionOrder.map((section) => ({
    section,
    href: isSectionPage ? `${homeSectionPaths[section]}?lang=${locale}` : `#${section}`,
    label: getNavigationLabel(content, section),
    isActive: section === activeSection,
  }));

  const openMenu = () => {
    menuRef.current?.showModal();
    onMenuChange?.(true);
  };
  // The page is released before the dialog closes, so an anchor link clicked
  // inside the menu can still scroll to its section.
  const closeMenu = () => {
    onMenuChange?.(false);
    menuRef.current?.close();
  };

  // `close` also fires for Escape, so the page is always released again.
  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;

    const handleClose = () => onMenuChange?.(false);
    menu.addEventListener('close', handleClose);
    return () => menu.removeEventListener('close', handleClose);
  }, [onMenuChange]);

  return (
    <header className="pc-header" data-header>
      <div className="pc-header-bar">
        <HomeLogo href={isSectionPage ? `/?lang=${locale}` : '#utama'} />

        <nav className="pc-nav" aria-label="Pesan Cinta">
          {navItems.map((item) => (
            <a key={item.section} href={item.href} aria-current={item.isActive ? 'page' : undefined}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="pc-header-tools">
          <HomeLanguageToggle locale={locale} label={content.languageLabel} onChange={onLocaleChange} />
          <button type="button" className="pc-menu-button" aria-haspopup="dialog" aria-label={content.menuLabel} onClick={openMenu}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M4 8h16" />
              <path d="M4 16h16" />
            </svg>
          </button>
        </div>
      </div>

      <dialog
        className="pc-menu"
        ref={menuRef}
        aria-label="Menu"
        onClick={(event) => {
          // A click on the backdrop lands on the dialog element itself.
          if (event.target === event.currentTarget) closeMenu();
        }}
      >
        <div className="pc-menu-panel">
          <div className="pc-menu-top">
            <p className="pc-menu-title">Menu</p>
            <button type="button" className="pc-menu-button" aria-label={content.closeMenuLabel} onClick={closeMenu}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12" />
                <path d="M18 6 6 18" />
              </svg>
            </button>
          </div>
          <nav className="pc-menu-links" aria-label="Menu">
            {navItems.map((item, index) => (
              <a key={item.section} href={item.href} aria-current={item.isActive ? 'page' : undefined} onClick={closeMenu}>
                <span className="pc-menu-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </dialog>
    </header>
  );
}
