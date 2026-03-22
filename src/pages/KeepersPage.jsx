import { useState } from 'react';
import KeeperTable from '../components/KeeperTable';
import SectionCard from '../components/SectionCard';
import TeamKeeperCard from '../components/TeamKeeperCard';
import { keepers } from '../data/keepers';
import { teams } from '../data/teams';

const sortOptions = {
  desc: 'Most years remaining',
  asc: 'Fewest years remaining',
};

function KeepersPage() {
  const [teamFilter, setTeamFilter] = useState('all');
  const [positionFilter, setPositionFilter] = useState('all');
  const [eligibleOnly, setEligibleOnly] = useState(false);
  const [sortDirection, setSortDirection] = useState('desc');

  const positions = [...new Set(keepers.map((keeper) => keeper.position))];
  const teamsById = Object.fromEntries(teams.map((team) => [team.id, team]));

  const filteredKeepers = keepers
    .filter((keeper) => (teamFilter === 'all' ? true : keeper.teamId === teamFilter))
    .filter((keeper) => (positionFilter === 'all' ? true : keeper.position === positionFilter))
    .filter((keeper) => (eligibleOnly ? keeper.eligible : true))
    .sort((left, right) => {
      if (sortDirection === 'asc') {
        return left.yearsRemaining - right.yearsRemaining;
      }

      return right.yearsRemaining - left.yearsRemaining;
    });

  const eligibleCount = keepers.filter((keeper) => keeper.eligible).length;

  return (
    <div className="page-stack">
      <SectionCard
        eyebrow="Sticker Binder"
        title="Retention windows for every team"
        description="Filter by roster, position, eligibility, and years remaining without relying on external data or player headshots."
      >
        <div className="keeper-summary-strip">
          <div>
            <span className="overview-list__label">Eligible keepers</span>
            <strong>{eligibleCount}</strong>
          </div>
          <div>
            <span className="overview-list__label">Expired keepers</span>
            <strong>{keepers.length - eligibleCount}</strong>
          </div>
          <div>
            <span className="overview-list__label">Teams tracked</span>
            <strong>{teams.length}</strong>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Lineup Controls" description={`Showing ${filteredKeepers.length} of ${keepers.length} keepers`}>
        <div className="filters-grid">
          <label className="filter-control">
            <span>Team</span>
            <select value={teamFilter} onChange={(event) => setTeamFilter(event.target.value)}>
              <option value="all">All teams</option>
              {teams.map((team) => (
                <option key={team.id} value={team.id}>
                  {team.teamName}
                </option>
              ))}
            </select>
          </label>
          <label className="filter-control">
            <span>Position</span>
            <select
              value={positionFilter}
              onChange={(event) => setPositionFilter(event.target.value)}
            >
              <option value="all">All positions</option>
              {positions.map((position) => (
                <option key={position} value={position}>
                  {position}
                </option>
              ))}
            </select>
          </label>
          <label className="filter-control">
            <span>Sort</span>
            <select
              value={sortDirection}
              onChange={(event) => setSortDirection(event.target.value)}
            >
              {Object.entries(sortOptions).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label className="toggle-control">
            <input
              type="checkbox"
              checked={eligibleOnly}
              onChange={(event) => setEligibleOnly(event.target.checked)}
            />
            <span>Show only eligible keepers</span>
          </label>
        </div>
      </SectionCard>

      <section className="desktop-only">
        <KeeperTable keepers={filteredKeepers} teamsById={teamsById} />
      </section>

      <section className="mobile-keeper-grid mobile-only">
        {filteredKeepers.map((keeper) => (
          <TeamKeeperCard key={keeper.id} keeper={keeper} team={teamsById[keeper.teamId]} />
        ))}
      </section>
    </div>
  );
}

export default KeepersPage;
