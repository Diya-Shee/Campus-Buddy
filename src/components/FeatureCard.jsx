
function FeatureCard({ icon: Icon, title, description, color, tag }) {
  return (
    <article className="feature-card">
      <div className={`feature-icon ${color}`}>
        <Icon size={23} />
      </div>

      <div className="feature-card-heading">
        <h3>{title}</h3>
        <span className="feature-tag">{tag}</span>
      </div>

      <p>{description}</p>

      <div className="feature-footer">
        <span>Explore module</span>
        <span className="arrow">↗</span>
      </div>
    </article>
  );
}

export default FeatureCard;
