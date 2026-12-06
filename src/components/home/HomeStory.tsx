import type { HomePageContent } from '../../content/pesanCintaHome';
import { HomeImage, Kicker, ScrubWords, SplitWords } from './primitives';

type SectionProps = {
  content: HomePageContent;
};

// About is written as a letter on paper: the words darken as they are read,
// and the two founders sign it at the bottom.
export function HomeAbout({ content }: SectionProps) {
  const { about } = content;

  return (
    <section id="tentang" className="pc-section pc-about" data-about aria-labelledby="pc-about-title">
      <div className="pc-wrap pc-about-grid">
        <Kicker tone="ink">{about.label}</Kicker>
        <div className="pc-letter">
          <SplitWords className="pc-h2 pc-about-title" id="pc-about-title" text={about.title} />
          <div className="pc-letter-body" data-letter>
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>
                <ScrubWords text={paragraph} wordAttribute="data-letter-word" />
              </p>
            ))}
          </div>
        </div>
      </div>

      <div className="pc-wrap">
        <div className="pc-founders" data-founders>
          <div className="pc-founders-copy" data-pc-group>
            <p className="pc-founders-signoff" data-pc-item>
              {about.signOff}
            </p>
            <p className="pc-founders-names" data-pc-item>
              {about.founders.map((founder) => founder.name).join(' & ')}
            </p>
            <p className="pc-founders-label" data-pc-item>
              {about.foundersLabel}
            </p>
          </div>
          <div className="pc-founders-portraits">
            {about.founders.map((founder) => (
              <figure key={founder.name} className="pc-founder" data-founder>
                <HomeImage src={founder.src} alt={founder.alt} sizes="(min-width: 1024px) 18vw, 40vw" />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// The team posters arrive as a loose stack and spread into a row.
export function HomeTeam({ content }: SectionProps) {
  const { team } = content;

  return (
    <section id="tim" className="pc-section pc-team" data-team aria-labelledby="pc-team-title">
      <div className="pc-wrap">
        <header className="pc-section-head">
          <Kicker>{team.label}</Kicker>
          <SplitWords className="pc-h2" id="pc-team-title" text={team.title} />
          <p className="pc-body" data-pc-reveal>
            {team.summary}
          </p>
        </header>
      </div>

      <ul className="pc-team-row" data-team-row>
        {team.posters.map((poster) => (
          <li key={poster.src} className="pc-team-card" data-team-card>
            <figure className="pc-poster">
              <img src={poster.src} alt={poster.alt} width="1024" height="1280" loading="lazy" decoding="async" />
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}

// Three missions, one at a time: on large screens the section holds still
// while each mission and its postcard take their turn.
export function HomeMissions({ content }: SectionProps) {
  const { missions } = content;
  const items = [missions.featured, ...missions.supporting];

  return (
    <section id="misi" className="pc-section pc-missions" data-missions aria-labelledby="pc-missions-title">
      <div className="pc-missions-stage" data-missions-stage>
        <div className="pc-wrap pc-missions-layout">
          <header className="pc-missions-head">
            <Kicker>{missions.label}</Kicker>
            <SplitWords className="pc-h2 pc-missions-title" id="pc-missions-title" text={missions.title} />
          </header>

          <div className="pc-missions-grid">
            <span className="pc-missions-progress" aria-hidden="true">
              <span data-missions-progress />
            </span>
            {items.map((mission, index) => (
              <div key={mission.title} className="pc-mission" style={{ ['--i' as string]: index }}>
                <div className="pc-mission-copy" data-mission>
                  <p className="pc-mission-index" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3>{mission.title}</h3>
                  <p>{mission.description}</p>
                </div>
                <figure className="pc-mission-media" data-mission-media>
                  <HomeImage src={mission.media} alt={mission.mediaAlt} sizes="(min-width: 1024px) 30vw, 70vw" />
                </figure>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
