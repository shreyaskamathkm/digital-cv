import { cv } from '../data/cv';
import SectionHeader from './SectionHeader';

const Background = () => (
  <section className="section" id="background">
    <div className="wrap">
      <SectionHeader
        index="05"
        title="Background"
        description="Doctoral research at Tufts, graduate work at UTSA, and ongoing peer review for IEEE, MDPI, and the European Research Council."
      />

      <div className="background-grid">
        <div>
          <div className="stack-label">Education</div>
          <div>
            {cv.education.map((item) => (
              <div className="edu" key={item.degree}>
                <div>
                  <h3>{item.degree}</h3>
                  <div className="school">{item.school}</div>
                </div>
                <div className="year">{item.year}</div>
                <p>{item.note}</p>
              </div>
            ))}
          </div>

          <div className="stack-gap" />

          <div className="stack-label">Awards</div>
          <ul className="plain">
            {cv.awards.map((award) => (
              <li key={award}>{award}</li>
            ))}
          </ul>
        </div>

        <div>
          <div className="stack-label">Peer review</div>
          <ul className="plain">
            {cv.service.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default Background;
