const SectionHeader = ({ index, title, description }) => (
  <div className="section-head">
    <div className="section-title">
      <span className="idx">{index} //</span>
      <h2>{title}</h2>
    </div>
    {description && <p>{description}</p>}
  </div>
);

export default SectionHeader;
