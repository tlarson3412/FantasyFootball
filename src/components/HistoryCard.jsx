function HistoryCard({ season, champion, runnerUp, mvp, note }) {
  return (
    <article className="history-card">
      <div className="history-card__season">{season}</div>
      <div className="history-card__content">
        <p className="history-card__label">Champions Board</p>
        <h3>{champion}</h3>
        <p className="history-card__runner-up">Defeated {runnerUp}</p>
        <p className="history-card__mvp">Featured player: {mvp}</p>
        <p>{note}</p>
      </div>
    </article>
  );
}

export default HistoryCard;
