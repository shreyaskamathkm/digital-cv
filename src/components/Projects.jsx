import { cv } from '../data/cv';
import SectionHeader from './SectionHeader';

const Projects = () => (
  <section className="section" id="work">
    <div className="wrap">
      <SectionHeader
        index="02"
        title="Selected work"
        description="Open-source tools, datasets, and model architectures used by researchers and engineers."
      />

      <div className="project-grid">
        {cv.projects.map((project) => (
          <a
            className="project"
            key={project.title}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="project-top">
              <span>{project.number} / Selected work</span>
              <span className="arrow" aria-hidden="true">
                ↗
              </span>
            </div>
            <div className="kicker">{project.kicker}</div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="project-stats">
              {project.stats.map((stat) => (
                <span key={stat}>{stat}</span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
