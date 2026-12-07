import { dtrPhotos, dtrStoryPhotos, type DtrContent } from '../../content/disconnectToReconnect';
import { DtrImage, Eyebrow, SplitWords } from './primitives';

const pad = (value: number) => String(value).padStart(2, '0');

export function DtrManifesto({ content }: { content: DtrContent['manifesto'] }) {
  const words = content.text.split(/\s+/).filter(Boolean);

  return (
    <section className="dtr-section dtr-manifesto" data-manifesto aria-labelledby="dtr-manifesto-text">
      <div className="dtr-wrap dtr-manifesto-grid">
        <Eyebrow index="01">{content.eyebrow}</Eyebrow>
        <div>
          <p className="dtr-manifesto-text" id="dtr-manifesto-text" data-manifesto-text>
            <span className="sr-only">{content.text}</span>
            {words.map((word, index) => (
              <span key={`${word}-${index}`} aria-hidden="true" data-manifesto-word>
                {word}{' '}
              </span>
            ))}
          </p>
          <p className="dtr-manifesto-note" data-dtr-reveal>
            {content.note}
          </p>
        </div>
      </div>
    </section>
  );
}

// With motion enabled this becomes one pinned frame whose photo and text
// change per chapter: two columns on large screens, one column on phones and
// portrait tablets (see `.dtr-pinned` in disconnect.css and the story timeline
// in useDtrMotion). Everywhere else it is a plain list.
export function DtrStory({ content }: { content: DtrContent['story'] }) {
  const total = content.chapters.length;

  return (
    <section className="dtr-section dtr-story" data-story aria-labelledby="dtr-story-title">
      <div className="dtr-wrap dtr-story-inner">
        <div className="dtr-story-header" data-story-header>
          <div>
            <Eyebrow index="02">{content.eyebrow}</Eyebrow>
            <SplitWords className="dtr-h2" text={content.headline} id="dtr-story-title" />
          </div>
          <ol className="dtr-story-markers" aria-hidden="true">
            {content.chapters.map((chapter, index) => (
              <li key={chapter.label} data-story-marker>
                <span>{pad(index + 1)}</span>
                {chapter.label}
              </li>
            ))}
          </ol>
        </div>

        <div className="dtr-story-list" data-story-list>
          {content.chapters.map((chapter, index) => {
            const photo = dtrStoryPhotos[index];

            return (
              <article className="dtr-story-item" key={chapter.label}>
                <figure className="dtr-story-shot" data-story-shot data-dtr-image>
                  <DtrImage photo={photo} sizes="(min-width: 1024px) 56vw, 100vw" />
                </figure>
                <div className="dtr-story-step" data-story-step>
                  <p className="dtr-story-count" data-dtr-reveal>
                    <span>{pad(index + 1)}</span> / {pad(total)} · {chapter.label}
                  </p>
                  <h3 className="dtr-h3" data-dtr-reveal>
                    {chapter.title}
                  </h3>
                  <p className="dtr-body" data-dtr-reveal>
                    {chapter.text}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="dtr-story-progress" aria-hidden="true">
          <span data-story-progress />
        </div>
      </div>
    </section>
  );
}

export function DtrStage({ content }: { content: DtrContent['stage'] }) {
  const [sideA, sideB] = dtrPhotos.stageSide;

  return (
    <section className="dtr-section dtr-stage" data-stage aria-labelledby="dtr-stage-title">
      <div className="dtr-wrap">
        <div className="dtr-stage-head">
          <div>
            <Eyebrow index="03">{content.eyebrow}</Eyebrow>
            <SplitWords className="dtr-h2" text={content.headline} id="dtr-stage-title" />
          </div>
          <p className="dtr-body dtr-stage-intro" data-dtr-reveal>
            {content.text}
          </p>
        </div>

        <figure className="dtr-stage-main" data-dtr-image>
          <DtrImage photo={dtrPhotos.stageMain} sizes="(min-width: 1280px) 1184px, 100vw" className="dtr-parallax-img" data-dtr-parallax />
        </figure>

        <div className="dtr-stage-lower">
          <ul className="dtr-people" data-dtr-group>
            {content.people.map((person) => (
              <li key={person.name} data-dtr-item>
                <span className="dtr-people-role">{person.role}</span>
                <span className="dtr-people-name">{person.name}</span>
              </li>
            ))}
          </ul>
          <div className="dtr-stage-side">
            <figure data-dtr-image>
              <DtrImage photo={sideA} sizes="(min-width: 1024px) 30vw, 50vw" />
            </figure>
            <figure data-dtr-image>
              <DtrImage photo={sideB} sizes="(min-width: 1024px) 30vw, 50vw" />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
