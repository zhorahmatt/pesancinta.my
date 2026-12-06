import { useEffect, useRef } from 'react';
import type { HomeEvent, HomeLocale, HomePageContent } from '../../content/pesanCintaHome';
import { trackCtaClick } from '../../lib/tracking';
import { createWhatsAppUrl } from '../../lib/whatsapp';
import { ArrowIcon, ChatIcon, HomeImage, Kicker, SplitWords } from './primitives';

type HomeActivitiesProps = {
  content: HomePageContent;
  locale: HomeLocale;
};

// The postcard strip drifts on its own, so it only runs while it is on screen.
function usePauseWhenOffscreen<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => node.classList.toggle('is-offscreen', !entry.isIntersecting),
      { threshold: 0.01 },
    );
    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return ref;
}

function PostcardStrip({ photos, label, alt }: { photos: readonly string[]; label: string; alt: string }) {
  const stripRef = usePauseWhenOffscreen<HTMLDivElement>();

  return (
    <div className="pc-postcards" data-pc-reveal>
      <p className="pc-postcards-label">{label}</p>
      <div className="pc-postcards-viewport is-offscreen" ref={stripRef} data-postcards>
        <div className="pc-postcards-track">
          {/* The second run only exists to close the loop, so it is hidden from assistive technology. */}
          {[false, true].map((isClone) => (
            <ul key={String(isClone)} className="pc-postcards-run" aria-hidden={isClone || undefined}>
              {photos.map((photo, index) => (
                <li key={photo} className="pc-postcard" style={{ ['--tilt' as string]: `${index % 2 === 0 ? -2 : 2.5}deg` }}>
                  <HomeImage src={photo} alt={isClone ? '' : alt} sizes="(min-width: 1024px) 18vw, 46vw" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}

type UpcomingEventProps = {
  event: HomeEvent;
  index: number;
  labels: HomePageContent['activities']['detailsLabels'];
  fallbackHref?: string;
};

function UpcomingEvent({ event, index, labels, fallbackHref }: UpcomingEventProps) {
  const details: [label: string, value: string | undefined, wide?: boolean][] = [
    [labels.date, event.date],
    [labels.duration, event.duration],
    [labels.venue, event.venue ? `${event.venue}${event.city ? `, ${event.city}` : ''}` : undefined, true],
    [labels.organizer, event.organizer],
    [labels.trainers, event.trainers],
    [labels.poweredBy, event.poweredBy, true],
  ];

  return (
    <article className="pc-event" data-event>
      <figure className="pc-event-flyer" data-event-flyer>
        <img src={event.media} alt={event.title} width="1024" height="1280" loading="lazy" decoding="async" />
      </figure>

      <div className="pc-event-copy" data-pc-group>
        <p className="pc-event-index" data-pc-item>
          <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          {event.venue ?? event.label}
        </p>
        <h4 data-pc-item>{event.title}</h4>
        {event.tagline && (
          <p className="pc-event-tagline" data-pc-item>
            “{event.tagline}”
          </p>
        )}
        <p className="pc-body" data-pc-item>
          {event.summary}
        </p>

        <dl className="pc-event-details" data-pc-item>
          {details.map(
            ([label, value, wide]) =>
              value && (
                <div key={label} className={wide ? 'pc-event-detail-wide' : undefined}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ),
          )}
        </dl>

        <div className="pc-event-actions" data-pc-item>
          {event.cta && (
            <a
              className="pc-button pc-button-primary"
              href={event.cta.href || fallbackHref || '/the-inner-compass-workshop'}
              data-pc-magnetic
              onClick={() => trackCtaClick({ location: `home-upcoming-event-${index + 1}`, target: event.cta!.trackingTarget })}
            >
              {event.cta.label}
              <ArrowIcon />
            </a>
          )}
        </div>

        {event.contacts && event.contacts.length > 0 && (
          <div className="pc-event-contacts" data-pc-item>
            <p>{labels.contact}</p>
            <ul>
              {event.contacts.map((contact) => (
                <li key={contact.phone}>
                  <a
                    href={createWhatsAppUrl(contact.phone, `Halo ${contact.name}, saya ingin bertanya mengenai ${event.title}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ChatIcon />
                    <span>
                      {contact.name} · {contact.phone}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
}

export function HomeActivities({ content, locale }: HomeActivitiesProps) {
  const { activities } = content;
  const upcomingEvents = activities.upcomingEvents ?? [activities.upcoming];

  return (
    <section id="kegiatan" className="pc-section pc-activities" data-activities aria-labelledby="pc-activities-title">
      <div className="pc-wrap">
        <header className="pc-section-head pc-section-head-wide">
          <Kicker>{activities.label}</Kicker>
          <SplitWords className="pc-h2 pc-h2-large" id="pc-activities-title" text={activities.title} />
        </header>

        <div className="pc-past" data-past>
          <div className="pc-past-head">
            <p className="pc-label" data-pc-reveal>
              {activities.past.label}
            </p>
            <SplitWords as="h3" className="pc-h3" text={activities.past.title} />
            <p className="pc-body" data-pc-reveal>
              {activities.past.summary}
            </p>
          </div>

          <ul className="pc-recaps">
            {activities.recaps.map((recap) => (
              <li key={recap.href}>
                <a
                  className="pc-recap"
                  href={`${recap.href}?lang=${locale}`}
                  data-recap
                  onClick={() => trackCtaClick({ location: 'home-recaps', target: recap.href.replace('/', '') })}
                >
                  <div className="pc-recap-media">
                    <HomeImage src={recap.media.src} alt={recap.media.alt} sizes="(min-width: 1024px) 50vw, 92vw" data-pc-parallax />
                  </div>
                  <div className="pc-recap-copy">
                    <p className="pc-recap-kicker">{recap.kicker}</p>
                    <h4>{recap.title}</h4>
                    <p className="pc-recap-meta">{recap.meta}</p>
                    <span className="pc-recap-cta">
                      {activities.recapCta}
                      <ArrowIcon direction="up-right" />
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {activities.past.gallery && activities.past.gallery.length > 0 && (
        <PostcardStrip photos={activities.past.gallery} label={activities.galleryLabel} alt={activities.galleryAlt} />
      )}

      <div className="pc-wrap pc-upcoming" data-upcoming>
        <SplitWords as="h3" className="pc-h3 pc-upcoming-title" text={activities.upcoming.label} />
        {upcomingEvents.map((event, index) => (
          <UpcomingEvent
            key={event.title + index}
            event={event}
            index={index}
            labels={activities.detailsLabels}
            fallbackHref={activities.upcoming.cta?.href}
          />
        ))}
      </div>
    </section>
  );
}
