import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  dtrFacesPhotos,
  dtrGalleryPhotos,
  getPhotoSources,
  type DtrContent,
  type DtrGalleryCategory,
} from '../../content/disconnectToReconnect';
import { ArrowIcon, DtrImage, Eyebrow, SplitWords } from './primitives';

const pad = (value: number) => String(value).padStart(2, '0');

// Natively swipeable row. Where the pinned scenes run (large screens, phones
// and portrait tablets with motion enabled), vertical scroll drives the rail
// sideways instead (see the faces scene in useDtrMotion).
export function DtrFaces({ content }: { content: DtrContent['faces'] }) {
  return (
    <section className="dtr-section dtr-faces" data-faces aria-labelledby="dtr-faces-title">
      <div className="dtr-wrap dtr-faces-header" data-faces-header>
        <div>
          <Eyebrow index="04">{content.eyebrow}</Eyebrow>
          <SplitWords className="dtr-h2" text={content.headline} id="dtr-faces-title" />
        </div>
        <div className="dtr-faces-aside" data-dtr-reveal>
          <p className="dtr-body">{content.text}</p>
          <p className="dtr-faces-hint">
            {content.hint}
            <ArrowIcon />
          </p>
        </div>
      </div>

      <div className="dtr-faces-track" data-faces-track tabIndex={0} role="group" aria-label={content.headline}>
        <ul className="dtr-faces-rail" data-faces-rail>
          {dtrFacesPhotos.map((photo, index) => (
            <li className="dtr-face" key={photo.id}>
              <figure>
                <DtrImage photo={photo} sizes="(min-width: 1024px) 24vw, 68vw" />
              </figure>
              <span className="dtr-face-index" aria-hidden="true">
                {pad(index + 1)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

type FilterKey = 'all' | DtrGalleryCategory;
const filterOrder: readonly FilterKey[] = ['all', 'pentas', 'hadirin', 'momen'];

type DtrGalleryProps = {
  content: DtrContent['gallery'];
  /** Lets the page pause smooth scrolling while the lightbox is open. */
  onLightboxChange?: (isOpen: boolean) => void;
};

export function DtrGallery({ content, onLightboxChange }: DtrGalleryProps) {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const gridRef = useRef<HTMLUListElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const photos = useMemo(
    () => (filter === 'all' ? dtrGalleryPhotos : dtrGalleryPhotos.filter((photo) => photo.category === filter)),
    [filter],
  );
  const activePhoto = activeIndex === null ? null : photos[activeIndex];

  // Tiles fade up as they enter the viewport. Plain CSS + IntersectionObserver
  // keeps this independent from the scroll-linked GSAP scenes.
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const tiles = Array.from(grid.querySelectorAll<HTMLElement>('[data-gallery-tile]'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    tiles.forEach((tile) => observer.observe(tile));
    // Filtering changes the page height, so later scroll scenes need re-measuring.
    const frame = window.requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, [photos]);

  const close = useCallback(() => setActiveIndex(null), []);
  const step = useCallback(
    (delta: number) => setActiveIndex((current) => (current === null ? current : (current + delta + photos.length) % photos.length)),
    [photos.length],
  );

  const isOpen = activeIndex !== null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
    onLightboxChange?.(isOpen);
    if (!isOpen) lastTriggerRef.current?.focus({ preventScroll: true });
  }, [isOpen, onLightboxChange]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, step]);

  return (
    <section className="dtr-section dtr-gallery" id="galeri" aria-labelledby="dtr-gallery-title">
      <div className="dtr-wrap">
        <div className="dtr-gallery-header" data-gallery-header>
          <div>
            <Eyebrow index="05">{content.eyebrow}</Eyebrow>
            <SplitWords className="dtr-h2" text={content.headline} id="dtr-gallery-title" />
            <p className="dtr-body dtr-gallery-intro" data-dtr-reveal>
              {content.text}
            </p>
          </div>
          <div className="dtr-filters" role="group" aria-label={content.filterLabel} data-dtr-reveal>
            {filterOrder.map((key) => {
              const count = key === 'all' ? dtrGalleryPhotos.length : dtrGalleryPhotos.filter((photo) => photo.category === key).length;

              return (
                <button
                  key={key}
                  type="button"
                  className="dtr-filter"
                  aria-pressed={filter === key}
                  onClick={() => {
                    setActiveIndex(null);
                    setFilter(key);
                  }}
                >
                  {content.filters[key]}
                  <span aria-hidden="true">{pad(count)}</span>
                </button>
              );
            })}
          </div>
        </div>

        <ul className="dtr-gallery-grid" ref={gridRef}>
          {photos.map((photo, index) => (
            <li key={photo.id} className={`dtr-tile dtr-tile-${photo.orientation}`} data-gallery-tile style={{ transitionDelay: `${(index % 4) * 70}ms` }}>
              <button
                type="button"
                aria-label={`${content.open}: ${photo.alt}`}
                onClick={(event) => {
                  lastTriggerRef.current = event.currentTarget;
                  setActiveIndex(index);
                }}
              >
                <DtrImage photo={photo} decorative sizes="(min-width: 1200px) 24vw, (min-width: 768px) 32vw, 48vw" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        className="dtr-lightbox"
        aria-label={activePhoto?.alt ?? content.eyebrow}
        data-lenis-prevent
        onClose={close}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        {activePhoto && (
          <div className="dtr-lightbox-body">
            <figure>
              <img
                key={activePhoto.id}
                src={getPhotoSources(activePhoto).src}
                alt={activePhoto.alt}
                width={getPhotoSources(activePhoto).width}
                height={getPhotoSources(activePhoto).height}
              />
              <figcaption>
                <span>
                  {pad((activeIndex ?? 0) + 1)} / {pad(photos.length)}
                </span>
                {activePhoto.alt}
              </figcaption>
            </figure>
            <div className="dtr-lightbox-controls">
              <button type="button" onClick={() => step(-1)} aria-label={content.previous}>
                <ArrowIcon direction="left" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label={content.next}>
                <ArrowIcon />
              </button>
              <button type="button" className="dtr-lightbox-close" onClick={close}>
                {content.close}
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
