import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getTksPhotoSources, tksGalleryPhotos, type TksContent, type TksGalleryCategory } from '../../content/tuhanKenapaSaya';
import { ArrowIcon, Eyebrow, SplitWords, TksImage } from './primitives';

const pad = (value: number) => String(value).padStart(2, '0');

type FilterKey = 'all' | TksGalleryCategory;
const filterOrder: readonly FilterKey[] = ['all', 'pentas', 'hadirin', 'suasana'];

// Every ninth tile is a double-size feature (see .tks-tile:nth-child(9n + 1)).
const featureEvery = 9;
const tileSizes = '(min-width: 1200px) 25vw, (min-width: 768px) 34vw, 50vw';
const featureSizes = '(min-width: 1200px) 50vw, (min-width: 768px) 67vw, 100vw';

const countFor = (key: FilterKey) =>
  key === 'all' ? tksGalleryPhotos.length : tksGalleryPhotos.filter((photo) => photo.category === key).length;

type TksGalleryProps = {
  content: TksContent['gallery'];
  /** Lets the page pause smooth scrolling while the lightbox is open. */
  onLightboxChange?: (isOpen: boolean) => void;
};

export function TksGallery({ content, onLightboxChange }: TksGalleryProps) {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const gridRef = useRef<HTMLUListElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const photos = useMemo(
    () => (filter === 'all' ? tksGalleryPhotos : tksGalleryPhotos.filter((photo) => photo.category === filter)),
    [filter],
  );
  const activePhoto = activeIndex === null ? null : photos[activeIndex];
  const activeSources = activePhoto ? getTksPhotoSources(activePhoto) : null;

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
    <section className="tks-section tks-gallery" id="galeri" aria-labelledby="tks-gallery-title">
      <div className="tks-wrap">
        <div className="tks-gallery-header" data-gallery-header>
          <div>
            <Eyebrow index="06">{content.eyebrow}</Eyebrow>
            <SplitWords className="tks-h2" text={content.headline} id="tks-gallery-title" />
            <p className="tks-body tks-gallery-intro" data-tks-reveal>
              {content.text}
            </p>
          </div>
          <div className="tks-filters" role="group" aria-label={content.filterLabel} data-tks-reveal>
            {filterOrder.map((key) => (
              <button
                key={key}
                type="button"
                className="tks-filter"
                aria-pressed={filter === key}
                onClick={() => {
                  setActiveIndex(null);
                  setFilter(key);
                }}
              >
                {content.filters[key]}
                <span aria-hidden="true">{pad(countFor(key))}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <ul className="tks-gallery-grid" ref={gridRef}>
        {photos.map((photo, index) => (
          <li key={photo.id} className="tks-tile" data-gallery-tile style={{ transitionDelay: `${(index % 4) * 70}ms` }}>
            <button
              type="button"
              aria-label={`${content.open}: ${photo.alt}`}
              onClick={(event) => {
                lastTriggerRef.current = event.currentTarget;
                setActiveIndex(index);
              }}
            >
              <TksImage photo={photo} decorative sizes={index % featureEvery === 0 ? featureSizes : tileSizes} />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="tks-lightbox"
        aria-label={activePhoto?.alt ?? content.eyebrow}
        data-lenis-prevent
        onClose={close}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        {activePhoto && activeSources && (
          <div className="tks-lightbox-body">
            <figure>
              <img key={activePhoto.id} src={activeSources.src} alt={activePhoto.alt} width={activeSources.width} height={activeSources.height} />
              <figcaption>
                <span>
                  {pad((activeIndex ?? 0) + 1)} / {pad(photos.length)}
                </span>
                {activePhoto.alt}
              </figcaption>
            </figure>
            <div className="tks-lightbox-controls">
              <button type="button" onClick={() => step(-1)} aria-label={content.previous}>
                <ArrowIcon direction="left" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label={content.next}>
                <ArrowIcon />
              </button>
              <button type="button" className="tks-lightbox-close" onClick={close}>
                {content.close}
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
