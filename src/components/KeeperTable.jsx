const positionClassNames = {
  QB: 'badge badge--qb',
  RB: 'badge badge--rb',
  WR: 'badge badge--wr',
  TE: 'badge badge--te',
};

function KeeperTable({ keepers, teamsById }) {
  return (
    <div className="keeper-table-wrap">
      <div className="keeper-table-wrap__header">
        <div>
          <p className="eyebrow">Scoreboard View</p>
          <h2>League Keeper Sheet</h2>
        </div>
        <span className="status-pill status-pill--outline">{keepers.length} Players</span>
      </div>
      <table className="keeper-table">
        <thead>
          <tr>
            <th>Player</th>
            <th>Team</th>
            <th>Pos</th>
            <th>NFL</th>
            <th>Years Left</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {keepers.map((keeper) => (
            <tr key={keeper.id}>
              <td>
                <div className="player-cell">
                  <div className="player-avatar">{keeper.playerName.split(' ').map((part) => part[0]).slice(0, 2).join('')}</div>
                  <div>
                    <strong>{keeper.playerName}</strong>
                    <p>{teamsById[keeper.teamId]?.teamName}</p>
                  </div>
                </div>
              </td>
              <td>
                <div className="table-owner-cell">
                  <strong>{teamsById[keeper.teamId]?.owner}</strong>
                  <span>Team captain</span>
                </div>
              </td>
              <td>
                <span className={positionClassNames[keeper.position] || 'badge'}>{keeper.position}</span>
              </td>
              <td>{keeper.nflTeam}</td>
              <td>{keeper.yearsRemaining}</td>
              <td>
                <span className={keeper.eligible ? 'status-pill status-pill--good' : 'status-pill status-pill--muted'}>
                  {keeper.eligible ? 'Eligible' : 'Expired'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default KeeperTable;
