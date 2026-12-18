export default function SectionHeading({ eyebrow, title, description, index }) {
  return (
    <div className="section-heading" data-reveal>
      <div>
        {index && <span className="section-index">{index}</span>}
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}