function SectionCard({ eyebrow, title, description, children, className = '' }) {
  return (
    <section className={`section-card ${className}`.trim()}>
      {(eyebrow || title || description) && (
        <header className="section-card__header">
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          {title ? <h2>{title}</h2> : null}
          {description ? <p className="section-card__description">{description}</p> : null}
        </header>
      )}
      <div className="section-card__body">{children}</div>
    </section>
  );
}

export default SectionCard;
