const positionClassNames = {
  QB: 'badge badge--qb',
  RB: 'badge badge--rb',
  WR: 'badge badge--wr',
  TE: 'badge badge--te',
};

function TeamKeeperCard({ keeper, team }) {
  const initials = keeper.playerName
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('');

  return (
    <article className="team-keeper-card">
      <p className="team-keeper-card__label">Keeper Card</p>
      <div className="team-keeper-card__top">
        <div className="player-avatar player-avatar--large">{initials}</div>
        <div>
          <h3>{keeper.playerName}</h3>
          <p>{team.teamName}</p>
        </div>
      </div>
      <div className="keeper-meta-row">
        <span className={positionClassNames[keeper.position] || 'badge'}>{keeper.position}</span>
        <span className="badge">{keeper.nflTeam}</span>
        <span className="badge">{keeper.yearsRemaining} years left</span>
      </div>
      <div className="team-keeper-card__footer">
        <span>{team.owner}</span>
        <span className={keeper.eligible ? 'status-pill status-pill--good' : 'status-pill status-pill--muted'}>
          {keeper.eligible ? 'Eligible' : 'Expired'}
        </span>
      </div>
    </article>
  );
}

export default TeamKeeperCard;
