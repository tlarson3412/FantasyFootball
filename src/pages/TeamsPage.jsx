import SectionCard from '../components/SectionCard';
import { keepers } from '../data/keepers';
import { teams } from '../data/teams';

function TeamsPage() {
  return (
    <div className="page-stack">
      <SectionCard
        eyebrow="Clubhouse"
        title="Owner snapshots"
        description="A simple league directory with just enough context for current bragging rights."
      />
      <div className="team-grid">
        {teams.map((team) => {
          const teamKeepers = keepers.filter((keeper) => keeper.teamId === team.id);
          const eligibleCount = teamKeepers.filter((keeper) => keeper.eligible).length;

          return (
            <article key={team.id} className="team-card">
              <div className="team-card__header">
                <div>
                  <p className="eyebrow">{team.owner}</p>
                  <h3>{team.teamName}</h3>
                </div>
                <span className="status-pill status-pill--outline">{team.lastSeasonResult}</span>
              </div>
              <div className="team-card__stats">
                <div>
                  <span className="overview-list__label">Championships</span>
                  <strong>{team.championships}</strong>
                </div>
                <div>
                  <span className="overview-list__label">Last record</span>
                  <strong>{team.record}</strong>
                </div>
                <div>
                  <span className="overview-list__label">Eligible keepers</span>
                  <strong>{eligibleCount}</strong>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export default TeamsPage;
