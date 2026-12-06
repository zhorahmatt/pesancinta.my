import type { CSSProperties } from 'react';
import { tksChapterPhotos, tksPhotos, type TksContent } from '../../content/tuhanKenapaSaya';
import { Eyebrow, SplitWords, TksImage } from './primitives';

const pad = (value: number) => String(value).padStart(2, '0');

// Stacked as a short list by default. On large screens with motion enabled the
// section pins and the questions are asked one at a time (see useTksMotion).
export function TksQuestions({ content }: { content: TksContent['questions'] }) {
  return (
    <section className="tks-questions" data-questions aria-labelledby="tks-questions-title">
      <div className="tks-questions-media" aria-hidden="true">
        <TksImage photo={tksPhotos.questions} sizes="100vw" decorative data-questions-img />
      </div>
      <div className="tks-questions-shade" aria-hidden="true" data-questions-shade />

      <div className="tks-wrap tks-questions-inner">
        <Eyebrow index="01">{content.eyebrow}</Eyebrow>
        <div className="tks-questions-stage">
          <ul className="tks-questions-list" data-tks-group>
            {content.lines.map((line) => (
              <li key={line} data-question data-tks-item>
                {line}
              </li>
            ))}
          </ul>
          <h2 className="tks-questions-answer" id="tks-questions-title" data-questions-answer data-tks-reveal>
            {content.answer}
          </h2>
        </div>
        <p className="tks-questions-note" data-questions-note data-tks-reveal>
          {content.note}
        </p>
      </div>
    </section>
  );
}

// Five chapters as cards. With motion on large screens each card sticks near
// the top and the next one slides over it.
export function TksNight({ content }: { content: TksContent['night'] }) {
  return (
    <section className="tks-section tks-night" id="malam-itu" aria-labelledby="tks-night-title">
      <div className="tks-wrap tks-night-header" data-night-header>
        <div>
          <Eyebrow index="02">{content.eyebrow}</Eyebrow>
          <SplitWords className="tks-h2" text={content.headline} id="tks-night-title" />
        </div>
        <p className="tks-body" data-tks-reveal>
          {content.text}
        </p>
      </div>

      <ol className="tks-wrap tks-cards" data-cards>
        {content.chapters.map((chapter, index) => (
          <li className="tks-card" key={chapter.label} data-card style={{ '--i': index } as CSSProperties}>
            <article className="tks-card-inner" data-card-inner>
              <figure className="tks-card-media">
                <TksImage photo={tksChapterPhotos[index]} sizes="(min-width: 1024px) 56vw, 100vw" />
              </figure>
              <div className="tks-card-body">
                <p className="tks-card-meta">
                  <span>
                    {pad(index + 1)} / {pad(content.chapters.length)}
                  </span>
                  <span>{chapter.label}</span>
                </p>
                <h3 className="tks-h3">{chapter.title}</h3>
                <p className="tks-body">{chapter.text}</p>
              </div>
              <span className="tks-card-dim" aria-hidden="true" data-card-dim />
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
