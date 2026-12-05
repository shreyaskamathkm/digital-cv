import { cv } from '../data/cv';
import SectionHeader from './SectionHeader';

const Toolkit = () => (
  <section className="section" id="toolkit">
    <div className="wrap">
      <SectionHeader
        index="03"
        title="Toolkit"
        description="From data curation and distributed training to optimized inference on constrained hardware."
      />

      <dl className="skill-table">
        {cv.skills.map((skill) => (
          <div className="skill-row" key={skill.label}>
            <dt>{skill.label}</dt>
            <dd>{skill.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Toolkit;
