// Build-time SEO output for the public pages.
//
// The site is rendered in the browser, so a crawler that does not run
// JavaScript (most AI answer engines, link-preview bots) would otherwise see an
// empty page. For every HTML entry this module produces:
// - JSON-LD structured data (organization, page, events), and
// - a plain semantic copy of the page text, placed inside #root. React replaces
//   it as soon as it mounts, so visitors with JavaScript never see it.
// Both are generated from the same content modules the pages render, so the
// two cannot drift apart. vite.config.ts injects the result into the HTML.

import snapshot from '../content/innerCompassSnapshot.json';
import { dtrContent, dtrDefaultLocale } from '../content/disconnectToReconnect';
import { workshopBatches, type InnerCompassData } from '../content/landing';
import { defaultHomeLocale, homeLocales, homeSectionOrder, type HomeEvent } from '../content/pesanCintaHome';
import { tksContent, tksDefaultLocale } from '../content/tuhanKenapaSaya';

export const siteUrl = 'https://pesancinta.my';
export const siteName = 'Pesan Cinta';

const organizationId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;

export type StaticPage = {
  /** JSON-LD graph for the page. */
  jsonLd: Record<string, unknown>;
  /** Semantic HTML copy of the page text. */
  html: string;
};

type JsonLd = Record<string, unknown>;

// ── Helpers ──────────────────────────────────────────────────────────

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const absolute = (path: string) => (path.startsWith('http') ? path : `${siteUrl}${path}`);

const tag = (name: string, text: string | undefined, attributes = '') =>
  text ? `<${name}${attributes}>${escapeHtml(text)}</${name}>` : '';

const link = (href: string, text: string) => `<a href="${escapeHtml(href)}">${escapeHtml(text)}</a>`;

const facts = (rows: readonly (readonly [label: string, value: string | undefined])[]) =>
  `<dl>${rows
    .filter(([, value]) => value)
    .map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value!)}</dd></div>`)
    .join('')}</dl>`;

const whatsAppHref = (phone: string) => `https://wa.me/${phone.replace(/\D/g, '')}`;

const months: Record<string, number> = {
  januari: 1,
  februari: 2,
  mac: 3,
  maret: 3,
  april: 4,
  mei: 5,
  jun: 6,
  juni: 6,
  julai: 7,
  juli: 7,
  ogos: 8,
  agustus: 8,
  september: 9,
  oktober: 10,
  november: 11,
  disember: 12,
  desember: 12,
};

/**
 * Turns a written date range such as "22-24 Januari 2027" into ISO dates.
 * It throws on anything it cannot read, so a new date format fails the build
 * instead of publishing a wrong date to search engines.
 */
export function parseDateRange(value: string): { startDate: string; endDate: string } {
  const match = value.trim().match(/^(\d{1,2})(?:\s*[-–]\s*(\d{1,2}))?\s+([A-Za-z]+)\s+(\d{4})$/);
  const month = match ? months[match[3].toLowerCase()] : undefined;
  if (!match || !month) throw new Error(`[seo] Cannot read the event date "${value}".`);

  const iso = (day: string) => `${match[4]}-${String(month).padStart(2, '0')}-${day.padStart(2, '0')}`;
  return { startDate: iso(match[1]), endDate: iso(match[2] ?? match[1]) };
}

const splitNames = (value: string | undefined) =>
  (value ?? '')
    .split(/\s*(?:,|&|\bdan\b)\s*/)
    .map((name) => name.trim())
    .filter(Boolean);

/** "Denpasar, Bali" or "Kota Makassar" as a schema.org place in Indonesia. */
function indonesianPlace(venue: string): JsonLd {
  const [locality, region] = venue
    .replace(/^Kota\s+/i, '')
    .split(',')
    .map((part) => part.trim());

  return {
    '@type': 'Place',
    name: venue,
    address: {
      '@type': 'PostalAddress',
      addressLocality: locality,
      ...(region ? { addressRegion: region } : {}),
      addressCountry: 'ID',
    },
  };
}

const organizationRef = { '@id': organizationId };

const organizationStub: JsonLd = {
  '@type': 'Organization',
  '@id': organizationId,
  name: siteName,
  url: `${siteUrl}/`,
  logo: absolute('/logo-pesan-cinta.png'),
};

const breadcrumb = (name: string, path: string): JsonLd => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: siteName, item: `${siteUrl}/` },
    { '@type': 'ListItem', position: 2, name, item: absolute(path) },
  ],
});

const graph = (...nodes: JsonLd[]): JsonLd => ({ '@context': 'https://schema.org', '@graph': nodes });

const wrap = (lang: string, body: string) => `<div class="static-content" lang="${lang}">${body}</div>`;

// ── Home ─────────────────────────────────────────────────────────────

const workshopPath = '/the-inner-compass-workshop';

function upcomingEventJsonLd(event: HomeEvent): JsonLd {
  return {
    '@type': 'Event',
    name: event.title,
    description: event.summary,
    ...(event.date ? parseDateRange(event.date) : {}),
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    inLanguage: 'id',
    image: absolute(event.media),
    url: absolute(event.cta?.href || workshopPath),
    ...(event.venue ? { location: indonesianPlace(event.venue) } : {}),
    organizer: organizationRef,
    performer: splitNames(event.trainers).map((name) => ({ '@type': 'Person', name })),
  };
}

function homePage(): StaticPage {
  const content = homeLocales[defaultHomeLocale];
  const { hero, about, team, missions, activities, footer } = content;
  const events = activities.upcomingEvents ?? [activities.upcoming];
  const missionItems = [missions.featured, ...missions.supporting];
  const sectionLabels = [content.navigation.about, content.navigation.team, content.navigation.missions, content.navigation.activities];
  const labels = activities.detailsLabels;

  const eventHtml = (event: HomeEvent) => `<article>
${tag('h4', event.title)}
${tag('p', event.tagline)}
${tag('p', event.summary)}
${facts([
  [labels.date, event.date],
  [labels.duration, event.duration],
  [labels.venue, event.venue ? `${event.venue}${event.city ? `, ${event.city}` : ''}` : undefined],
  [labels.organizer, event.organizer],
  [labels.trainers, event.trainers],
  [labels.poweredBy, event.poweredBy],
])}
${event.cta ? `<p>${link(event.cta.href || workshopPath, `${event.cta.label}: ${event.title}`)}</p>` : ''}
${
  event.contacts?.length
    ? `<p>${escapeHtml(labels.contact)}: ${event.contacts
        .map((contact) => link(whatsAppHref(contact.phone), `${contact.name} ${contact.phone}`))
        .join(', ')}</p>`
    : ''
}
</article>`;

  const html = wrap(
    defaultHomeLocale,
    `<header>
<p>${link('/', siteName)}</p>
<nav><ul>${homeSectionOrder.map((section, index) => `<li>${link(`#${section}`, sectionLabels[index])}</li>`).join('')}</ul></nav>
</header>
<main>
${tag('h1', hero.headline)}
${tag('p', hero.summary)}
${tag('p', hero.manifesto, ' lang="en"')}
<section id="tentang">
${tag('h2', `${about.label}: ${about.title}`)}
${about.paragraphs.map((paragraph) => tag('p', paragraph)).join('\n')}
${tag('p', `${about.signOff} ${about.founders.map((founder) => founder.name).join(' & ')} — ${about.foundersLabel}`)}
</section>
<section id="tim">
${tag('h2', `${team.label}: ${team.title}`)}
${tag('p', team.summary)}
<ul>${team.posters.map((poster) => tag('li', poster.alt)).join('')}</ul>
</section>
<section id="misi">
${tag('h2', `${missions.label}: ${missions.title}`)}
<ol>${missionItems.map((mission) => `<li>${tag('h3', mission.title)}${tag('p', mission.description)}</li>`).join('')}</ol>
</section>
<section id="kegiatan">
${tag('h2', `${activities.label}: ${activities.title}`)}
${tag('h3', activities.upcoming.label)}
${events.map(eventHtml).join('\n')}
${tag('h3', activities.past.title)}
${tag('p', activities.past.summary)}
<ul>${activities.recaps
      .map((recap) => `<li>${link(recap.href, `${recap.kicker}: ${recap.title}`)} — ${escapeHtml(recap.meta)}</li>`)
      .join('')}</ul>
</section>
</main>
<footer>
${tag('p', footer.statement)}
${tag('p', footer.copyright)}
</footer>`,
  );

  const description = `${hero.summary} ${about.paragraphs[0]}`;

  const jsonLd = graph(
    {
      ...organizationStub,
      description,
      slogan: hero.manifesto,
      image: absolute('/og.jpg'),
      founder: about.founders.map((founder) => ({ '@type': 'Person', name: founder.name })),
      areaServed: [
        { '@type': 'Country', name: 'Indonesia' },
        { '@type': 'Country', name: 'Malaysia' },
      ],
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: `${siteUrl}/`,
      name: siteName,
      description: hero.summary,
      inLanguage: ['id', 'ms'],
      publisher: organizationRef,
    },
    {
      '@type': 'WebPage',
      '@id': `${siteUrl}/#webpage`,
      url: `${siteUrl}/`,
      name: `${siteName} — ${hero.headline}`,
      description: hero.summary,
      inLanguage: defaultHomeLocale,
      isPartOf: { '@id': websiteId },
      about: organizationRef,
      primaryImageOfPage: { '@type': 'ImageObject', url: absolute('/og.jpg'), width: 1200, height: 630 },
    },
    ...events.map(upcomingEventJsonLd),
  );

  return { jsonLd, html };
}

// ── The Inner Compass Workshop ───────────────────────────────────────

function workshopPage(): StaticPage {
  const data = snapshot as unknown as InnerCompassData;
  const locale = data.defaultLocale;
  const content = data.locales[locale];
  const batches = Object.values(workshopBatches);
  const trainers = content.trainers.items.map((trainer) => trainer.name);
  const headline = content.hero.headlineLines.join(' ');
  const pillarsHeadline = [content.pillars.headlinePrefix, content.pillars.headlineAccent, content.pillars.headlineSuffix]
    .filter(Boolean)
    .join(' ');
  const labels = content.hero.eventLabels;

  const html = wrap(
    locale,
    `<header><p>${link('/', siteName)}</p></header>
<main>
${tag('h1', `The Inner Compass Workshop — ${headline}`)}
${tag('p', content.hero.subheadline)}
${batches
  .map(
    (batch) => `<section>
${tag('h2', batch.event.name)}
${tag('p', batch.tagline)}
${facts([
  [labels.date, `${batch.event.date}, ${batch.event.time}`],
  [labels.venue, batch.event.venue],
  [labels.city, batch.event.city],
  ['Kapasiti', batch.event.capacity],
  ['Penganjur', batch.event.organizers.join(', ')],
  ['Rakan', batch.event.partners.join(', ')],
  [content.trainers.roleLabel, trainers.join(' & ')],
])}
<p>${link(`${workshopPath}?batch=${batch.id}`, `${content.hero.ctaLabel} ${batch.event.name}`)}</p>
<p>WhatsApp: ${batch.contacts.map((contact) => link(whatsAppHref(contact.phone), `${contact.name} ${contact.phone}`)).join(', ')}</p>
</section>`,
  )
  .join('\n')}
<section>
${tag('h2', content.empathy.headline)}
${tag('p', content.empathy.subheadline)}
${content.empathy.paragraphs.map((paragraph) => tag('p', paragraph)).join('\n')}
</section>
<section>
${tag('h2', pillarsHeadline)}
${tag('p', content.pillars.subheadline)}
<ul>${content.pillars.items.map((item) => `<li>${tag('h3', item.title)}${tag('p', item.text)}</li>`).join('')}</ul>
</section>
<section>
${tag('h2', content.trainers.headline)}
${tag('p', content.trainers.subheadline)}
<ul>${content.trainers.items
      .map((trainer) => `<li>${tag('h3', trainer.name)}${tag('p', `${content.trainers.roleLabel}. “${trainer.quote}”`)}</li>`)
      .join('')}</ul>
</section>
</main>
<footer><p>${link('/', `${siteName} — laman utama`)}</p></footer>`,
  );

  const jsonLd = graph(
    organizationStub,
    {
      '@type': 'WebPage',
      '@id': `${siteUrl}${workshopPath}#webpage`,
      url: absolute(workshopPath),
      name: 'The Inner Compass Workshop',
      description: content.hero.subheadline,
      inLanguage: locale,
      isPartOf: { '@id': websiteId },
    },
    breadcrumb('The Inner Compass Workshop', workshopPath),
    ...batches.map((batch) => {
      const capacity = Number.parseInt(batch.event.capacity, 10);

      return {
        '@type': 'Event',
        name: batch.event.name,
        description: `${batch.tagline} ${content.hero.subheadline}`,
        ...parseDateRange(batch.event.date),
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        url: absolute(`${workshopPath}?batch=${batch.id}`),
        ...(Number.isFinite(capacity) ? { maximumAttendeeCapacity: capacity } : {}),
        location: indonesianPlace(batch.event.venue),
        organizer: organizationRef,
        sponsor: batch.event.partners.map((name) => ({ '@type': 'Organization', name })),
        performer: trainers.map((name) => ({ '@type': 'Person', name })),
      };
    }),
  );

  return { jsonLd, html };
}

// ── Event recaps ─────────────────────────────────────────────────────

// Machine-readable facts for the two past events. The recap content keeps the
// same facts as written text ("Ahad, 6 September 2026", "2.00 – 5.00 petang");
// both events ran on Malaysia time (UTC+8).
const recapFacts = {
  dtr: {
    path: '/disconnect-to-reconnect',
    name: 'Disconnect to Reconnect — Sharing Time Malaysia',
    startDate: '2026-09-06T14:00:00+08:00',
    endDate: '2026-09-06T17:00:00+08:00',
    place: { name: 'Raja Laut Ballroom, Ideas Hotel KL', addressLocality: 'Kuala Lumpur', addressCountry: 'MY' },
    organizers: ['ZIKRA', siteName],
  },
  tks: {
    path: '/tuhan-kenapa-saya',
    name: 'Tuhan, Kenapa Saya?',
    startDate: '2026-11-28T19:30:00+08:00',
    endDate: '2026-11-28T22:00:00+08:00',
    place: {
      name: 'Sabah International Convention Centre (SICC)',
      addressLocality: 'Kota Kinabalu',
      addressRegion: 'Sabah',
      addressCountry: 'MY',
    },
    organizers: [siteName],
  },
} as const;

function recapJsonLd(key: keyof typeof recapFacts, description: string, performers: readonly string[]): JsonLd {
  const fact = recapFacts[key];
  const { name: placeName, ...address } = fact.place;

  return graph(
    organizationStub,
    {
      '@type': 'WebPage',
      '@id': `${siteUrl}${fact.path}#webpage`,
      url: absolute(fact.path),
      name: `${fact.name} — Rekap Acara`,
      description,
      inLanguage: 'ms',
      isPartOf: { '@id': websiteId },
      primaryImageOfPage: { '@type': 'ImageObject', url: absolute(`${fact.path}/og.jpg`), width: 1200, height: 630 },
    },
    breadcrumb(fact.name, fact.path),
    {
      '@type': 'Event',
      name: fact.name,
      description,
      startDate: fact.startDate,
      endDate: fact.endDate,
      eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      inLanguage: 'ms',
      image: absolute(`${fact.path}/og.jpg`),
      url: absolute(fact.path),
      location: { '@type': 'Place', name: placeName, address: { '@type': 'PostalAddress', ...address } },
      organizer: fact.organizers.map((name) => (name === siteName ? organizationRef : { '@type': 'Organization', name })),
      performer: performers.map((name) => ({ '@type': 'Person', name })),
    },
  );
}

const recapFooter = (credit: string, copyright: string, upcomingLabel: string, homeLabel: string) => `<footer>
<p>${link('/#kegiatan', upcomingLabel)} · ${link('/', homeLabel)}</p>
${tag('p', credit)}
${tag('p', copyright)}
</footer>`;

function disconnectToReconnectPage(): StaticPage {
  const content = dtrContent[dtrDefaultLocale];
  const { hero, manifesto, story, stage, faces, gallery, closing, footer } = content;

  const html = wrap(
    dtrDefaultLocale,
    `<header><p>${link('/', content.homeLabel)}</p></header>
<main>
${tag('p', `${hero.kicker} · ${content.recapLabel}`)}
${tag('h1', `${hero.headline.first} ${hero.headline.second}`)}
${tag('p', hero.subheadline)}
${facts(hero.facts.map((fact) => [fact.label, fact.value] as const))}
<section>
${tag('h2', manifesto.eyebrow)}
${tag('p', manifesto.text)}
${tag('p', manifesto.note)}
</section>
<section>
${tag('h2', `${story.eyebrow}: ${story.headline}`)}
<ol>${story.chapters.map((chapter) => `<li>${tag('h3', `${chapter.label}: ${chapter.title}`)}${tag('p', chapter.text)}</li>`).join('')}</ol>
</section>
<section>
${tag('h2', `${stage.eyebrow}: ${stage.headline}`)}
${tag('p', stage.text)}
<ul>${stage.people.map((person) => tag('li', `${person.name} — ${person.role}`)).join('')}</ul>
</section>
<section>
${tag('h2', `${faces.eyebrow}: ${faces.headline}`)}
${tag('p', faces.text)}
</section>
<section>
${tag('h2', `${gallery.eyebrow}: ${gallery.headline}`)}
${tag('p', gallery.text)}
</section>
<section>
${tag('h2', closing.headline)}
${tag('p', closing.text)}
</section>
</main>
${recapFooter(footer.credit, footer.copyright, closing.primaryCta, content.homeLabel)}`,
  );

  return {
    jsonLd: recapJsonLd(
      'dtr',
      `${hero.subheadline} ${manifesto.note}`,
      stage.people.map((person) => person.name),
    ),
    html,
  };
}

function tuhanKenapaSayaPage(): StaticPage {
  const content = tksContent[tksDefaultLocale];
  const { hero, questions, night, stage, floor, crew, gallery, closing, footer } = content;
  const title = `${hero.titleLines.join(' ')}?`;
  const speaker = stage.facts[0]?.value ?? 'Hanan Attaki';

  const html = wrap(
    tksDefaultLocale,
    `<header><p>${link('/', content.homeLabel)}</p></header>
<main>
${tag('p', hero.kicker)}
${tag('h1', title)}
${tag('p', hero.subheadline)}
${facts(hero.facts.map((fact) => [fact.label, fact.value] as const))}
<section>
${tag('h2', questions.eyebrow)}
<ul>${questions.lines.map((line) => tag('li', line)).join('')}</ul>
${tag('p', `${questions.answer} ${questions.note}`)}
</section>
<section>
${tag('h2', `${night.eyebrow}: ${night.headline}`)}
${tag('p', night.text)}
<ol>${night.chapters.map((chapter) => `<li>${tag('h3', `${chapter.label}: ${chapter.title}`)}${tag('p', chapter.text)}</li>`).join('')}</ol>
</section>
<section>
${tag('h2', `${stage.eyebrow}: ${stage.headline}`)}
${tag('p', stage.text)}
${facts(stage.facts.map((fact) => [fact.label, fact.value] as const))}
</section>
<section>
${tag('h2', `${floor.eyebrow}: ${floor.headline}`)}
${tag('p', floor.text)}
</section>
<section>
${tag('h2', `${crew.eyebrow}: ${crew.headline}`)}
${tag('p', crew.text)}
</section>
<section>
${tag('h2', `${gallery.eyebrow}: ${gallery.headline}`)}
</section>
<section>
${tag('h2', closing.headline)}
${tag('p', closing.text)}
<p>${link('/disconnect-to-reconnect', closing.secondaryCta)}</p>
</section>
</main>
${recapFooter(footer.credit, footer.copyright, closing.primaryCta, content.homeLabel)}`,
  );

  return { jsonLd: recapJsonLd('tks', `${hero.subheadline} ${stage.text}`, [speaker]), html };
}

// ── Registry ─────────────────────────────────────────────────────────

/** Keyed by the HTML entry file, relative to the project root. */
export const staticPages: Record<string, () => StaticPage> = {
  'index.html': homePage,
  'the-inner-compass-workshop/index.html': workshopPage,
  'disconnect-to-reconnect/index.html': disconnectToReconnectPage,
  'tuhan-kenapa-saya/index.html': tuhanKenapaSayaPage,
};

/**
 * /llms.txt: a short Markdown summary of the site for AI assistants, built
 * from the same content so the upcoming events never go stale.
 */
export function llmsTxt(): string {
  const content = homeLocales[defaultHomeLocale];
  const { hero, about, missions, activities } = content;
  const events = activities.upcomingEvents ?? [activities.upcoming];
  const missionItems = [missions.featured, ...missions.supporting];

  return `# ${siteName}

> ${hero.summary} ${hero.manifesto}

${about.paragraphs.join(' ')}

${siteName} menyelenggarakan The Inner Compass Workshop dan sesi berbagi di Indonesia dan Malaysia. Situs ini tersedia dalam Bahasa Indonesia dan Bahasa Melayu. ${about.foundersLabel}: ${about.founders.map((founder) => founder.name).join(' & ')}.

## Halaman

- [${siteName}](${siteUrl}/): ${hero.headline}
- [The Inner Compass Workshop](${absolute(workshopPath)}): jadwal, lokasi, trainer, dan pendaftaran workshop.
${activities.recaps.map((recap) => `- [${recap.title}](${absolute(recap.href)}): rekap dan galeri foto ${recap.kicker}, ${recap.meta}.`).join('\n')}

## ${missions.label}

${missionItems.map((mission) => `- ${mission.title}: ${mission.description}`).join('\n')}

## ${activities.upcoming.label}

${events
  .map((event) =>
    [
      `- ${event.title}`,
      event.date,
      [event.venue, event.city].filter(Boolean).join(', '),
      event.trainers ? `${activities.detailsLabels.trainers}: ${event.trainers}` : undefined,
      absolute(event.cta?.href || workshopPath),
    ]
      .filter(Boolean)
      .join(' — '),
  )
  .join('\n')}
`;
}

/** Head markup shared by every page: hides the static copy once scripts run. */
export const staticContentHead = `<script>document.documentElement.classList.add('js')</script>
<style>
.js .static-content{display:none}
.static-content{max-width:44rem;margin:0 auto;padding:3rem 1.5rem;color:#fff;font:1rem/1.7 Inter,system-ui,sans-serif}
.static-content h1,.static-content h2{font-family:Lora,Georgia,serif;font-weight:500;line-height:1.15;margin:2.5rem 0 .75rem}
.static-content h1{font-size:2.25rem;margin-top:1rem}
.static-content h2{font-size:1.6rem}
.static-content h3,.static-content h4{font-weight:600;margin:1.25rem 0 .25rem}
.static-content p,.static-content ul,.static-content ol,.static-content dl{margin:.5rem 0}
.static-content a{color:#f3c651;text-decoration:underline}
.static-content dt{font-size:.75rem;letter-spacing:.14em;text-transform:uppercase;opacity:.7;margin-top:.5rem}
.static-content nav ul{display:flex;flex-wrap:wrap;gap:.25rem 1.25rem}
</style>`;

/** Serialises JSON-LD so it can never close its own script element. */
export const serializeJsonLd = (data: Record<string, unknown>) => JSON.stringify(data).replace(/</g, '\\u003c');
