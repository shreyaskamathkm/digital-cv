import { cv } from '../data/cv';
import '../styles/Hero.css';

const Hero = () => {
  const { hero } = cv;

  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="eyebrow mono">{hero.eyebrow}</div>

        <div className="hero-grid">
          <div>
            <h1>
              Shreyas
              <br />
              <span>Kamath</span>
            </h1>

            <div className="hero-role">
              <b>{cv.role}</b>
              <span className="slash">/</span>
              <span>{cv.company}</span>
              <span className="slash">/</span>
              <span>{cv.location}</span>
            </div>

            <p className="lede">
              <strong>{hero.ledeLead}</strong>
              {hero.ledeRest}
            </p>

            <div className="actions">
              <a className="btn btn-primary" href="#experience">
                Explore the work <span aria-hidden="true">↘</span>
              </a>
              <a className="btn" href={`mailto:${cv.email}`}>
                Email <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="console" aria-label="Profile photo">
            <div className="console-bar">
              <span>PROFILE / SKM-2026</span>
              <span className="live">Active</span>
            </div>

            <div className="console-body">
              <div className="portrait-box">
                <img
                  src={`${import.meta.env.BASE_URL}images/shreyas-portrait.jpg`}
                  alt="Shreyas Kamath"
                />
                <span className="portrait-label">Shreyas Kamath / PhD</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-specs">
          {hero.specs.map((spec) => (
            <div key={spec.label}>
              <b>{spec.value}</b>
              <span>{spec.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
