import { tksCrewPhotos, tksPhotos, type TksContent } from '../../content/tuhanKenapaSaya';
import { Eyebrow, SplitWords, TksImage } from './primitives';

export function TksStage({ content }: { content: TksContent['stage'] }) {
  return (
    <section className="tks-section tks-stage" data-stage aria-labelledby="tks-stage-title">
      <div className="tks-wrap">
        <div className="tks-stage-head">
          <Eyebrow index="03">{content.eyebrow}</Eyebrow>
          <SplitWords className="tks-h2 tks-stage-title" text={content.headline} id="tks-stage-title" />
        </div>

        <figure className="tks-stage-main" data-tks-image>
          <TksImage photo={tksPhotos.stageMain} sizes="(min-width: 1280px) 1200px, 100vw" className="tks-parallax-img" data-tks-parallax />
        </figure>

        <div className="tks-stage-grid">
          <div className="tks-stage-copy">
            <p className="tks-lead" data-tks-reveal>
              {content.text}
            </p>
            <dl className="tks-stage-facts" data-tks-group>
              {content.facts.map((fact) => (
                <div key={fact.label} data-tks-item>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="tks-stage-side">
            {tksPhotos.stageSide.map((photo) => (
              <figure key={photo.id} data-tks-image>
                <TksImage photo={photo} sizes="(min-width: 1024px) 28vw, 100vw" />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function TksFloor({ content }: { content: TksContent['floor'] }) {
  const [lead, second, third] = tksPhotos.floor;

  return (
    <section className="tks-section tks-floor" data-floor aria-labelledby="tks-floor-title">
      <div className="tks-wrap tks-floor-grid">
        <div className="tks-floor-copy">
          <Eyebrow index="04">{content.eyebrow}</Eyebrow>
          <SplitWords className="tks-h2" text={content.headline} id="tks-floor-title" />
          <p className="tks-body" data-tks-reveal>
            {content.text}
          </p>
        </div>
        <figure className="tks-floor-lead" data-tks-image>
          <TksImage photo={lead} sizes="(min-width: 1024px) 44vw, 100vw" />
        </figure>
        <figure className="tks-floor-second" data-tks-image>
          <TksImage photo={second} sizes="(min-width: 1024px) 26vw, 50vw" />
        </figure>
        <figure className="tks-floor-third" data-tks-image>
          <TksImage photo={third} sizes="(min-width: 1024px) 26vw, 50vw" />
        </figure>
      </div>
    </section>
  );
}

export function TksCrew({ content }: { content: TksContent['crew'] }) {
  return (
    <section className="tks-section tks-crew" data-crew aria-labelledby="tks-crew-title">
      <div className="tks-wrap tks-crew-head">
        <div>
          <Eyebrow index="05">{content.eyebrow}</Eyebrow>
          <SplitWords className="tks-h2" text={content.headline} id="tks-crew-title" />
        </div>
        <p className="tks-body" data-tks-reveal>
          {content.text}
        </p>
      </div>

      <ul className="tks-mosaic" data-tks-group>
        {tksCrewPhotos.map((photo, index) => (
          <li key={photo.id} data-tks-item>
            <figure>
              <TksImage photo={photo} sizes={index === 0 ? '(min-width: 768px) 67vw, 100vw' : '(min-width: 768px) 34vw, 50vw'} />
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
