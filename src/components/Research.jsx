import { cv } from '../data/cv';
import SectionHeader from './SectionHeader';

const Research = () => {
  const granted = cv.patents.granted.map((title, index) => ({
    state: 'Granted',
    title,
    url: cv.patents.urls?.granted?.[index],
  }));

  const pending = cv.patents.pending.map((title, index) => ({
    state: 'Pending',
    title,
    url: cv.patents.urls?.pending?.[index],
  }));

  return (
    <section className="section research" id="research">
      <div className="wrap">
        <SectionHeader
          index="04"
          title="Research & IP"
          description="Five granted patents, four pending applications, and 22 peer-reviewed papers with 680+ citations."
        />

        <div className="research-grid">
          <div>
            <h3>Patents</h3>
            <span className="sub">5 granted · 4 pending</span>
            <ul className="ledger">
              {[...granted, ...pending].map((patent) => (
                <li key={patent.title}>
                  <span className="yr">{patent.state}</span>
                  <span>
                    {patent.url ? (
                      <a
                        className="patent-title"
                        href={patent.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {patent.title}
                      </a>
                    ) : (
                      patent.title
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <p className="ip-note">
              <span>Licensing</span>
              Two patent families licensed for food-safety inspection.
            </p>
          </div>

          <div>
            <h3>Selected papers</h3>
            <span className="sub">
              6 of 22 · 680+ citations · h-index 11 · i10 12
            </span>
            <ul className="ledger">
              {cv.papers.map((paper) => (
                <li key={paper.title}>
                  <span className="yr">{paper.year}</span>
                  <span>
                    <span className="paper-title">{paper.title}</span>
                    <span className="paper-venue">
                      {paper.venue} · {paper.authors}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <a
              className="link-line"
              href={cv.links.scholar}
              target="_blank"
              rel="noopener noreferrer"
            >
              Full publication list ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Research;
