function StatCard({ label, value, detail }) {
  return (
    <article className="stat-card">
      <span className="stat-card__sticker">Game Day Stat</span>
      <p className="stat-card__label">{label}</p>
      <strong className="stat-card__value">{value}</strong>
      <p className="stat-card__detail">{detail}</p>
    </article>
  );
}

export default StatCard;
