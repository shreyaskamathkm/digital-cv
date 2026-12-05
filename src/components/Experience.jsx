import { cv } from '../data/cv';
import SectionHeader from './SectionHeader';

const RoleMeta = ({ role }) => (
  <div className="role-meta">
    <span className="period">{role.period}</span>
    <span className="loc">{role.location}</span>
    {role.current && <span className="current">Current</span>}
  </div>
);

const RoleTags = ({ stack }) => (
  <div className="tags">
    {stack.map((tag) => (
      <span key={tag}>{tag}</span>
    ))}
  </div>
);

const Glance = ({ glance }) => {
  if (Array.isArray(glance)) {
    return (
      <div className="glance">
        <span className="glance-label">At a glance</span>
        <dl className="glance-rows">
          {glance.map((item) => (
            <div className="glance-row" key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    );
  }

  return (
    <div className="glance">
      <span className="glance-label">At a glance</span>
      {glance}
    </div>
  );
};

const Experience = () => (
  <section className="section" id="experience">
    <div className="wrap">
      <SectionHeader
        index="01"
        title="Experience"
        description="A narrative CV: the current role in depth, two field notes, and the research that came before."
      />

      <div className="role-list">
        {cv.roles.map((role) => {
          const story = role.story
            ? Array.isArray(role.story)
              ? role.story
              : [role.story]
            : [];

          return (
            <article className={`role ${role.tier}`} key={`${role.company}-${role.title}`}>
              <RoleMeta role={role} />

              <div>
                <div className="role-kicker">{role.label}</div>
                <h3>{role.title}</h3>
                <div className="company">
                  {role.company}
                  <span>{role.location}</span>
                </div>

                <Glance glance={role.glance} />

                {role.beats ? (
                  <>
                    <div className="beats">
                      {role.beats.map((beat) => (
                        <div className="beat" key={beat.no}>
                          <span className="no">{beat.no}</span>
                          <h4>{beat.title}</h4>
                          <p>{beat.text}</p>
                        </div>
                      ))}
                    </div>

                    {role.reflection && (
                      <div className="reflection">
                        <span className="label">Reflection</span>
                        <p>{role.reflection}</p>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="story">
                    {story.map((paragraph) => (
                      <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                    ))}
                  </div>
                )}

                {role.note && <p className="role-note">{role.note}</p>}

                <RoleTags stack={role.stack} />
              </div>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default Experience;
