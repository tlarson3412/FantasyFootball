import { Link } from 'react-router-dom';
import SectionCard from '../components/SectionCard';
import StatCard from '../components/StatCard';
import { leagueMeta } from '../data/league';
import { teams } from '../data/teams';

function HomePage() {
  return (
    <div className="page-stack">
      <section className="hero-panel">
        <div className="hero-panel__content">
          <p className="eyebrow">Playground Commissioner Desk</p>
          <h1>{leagueMeta.leagueName}</h1>
          <p className="hero-panel__tagline">{leagueMeta.tagline}</p>
          <p className="hero-panel__description">{leagueMeta.description}</p>
          <div className="hero-panel__actions">
            <Link to="/keepers" className="button-link button-link--primary">
              View Keepers
            </Link>
            <Link to="/rules" className="button-link">
              Review Rules
            </Link>
          </div>
        </div>
        <SectionCard
          eyebrow="Latest Whistle"
          title={leagueMeta.commissionerUpdate.title}
          description={`${leagueMeta.commissioner} • ${leagueMeta.commissionerUpdate.date}`}
          className="update-card"
        >
          <p>{leagueMeta.commissionerUpdate.body}</p>
        </SectionCard>
      </section>

      <section className="stats-grid">
        {leagueMeta.stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </section>

      <section className="content-grid">
        <SectionCard
          eyebrow="Field Map"
          title="Everything managers need before draft day"
          description="The site is data-driven so each page stays easy to update without touching layout code."
        >
          <div className="quick-link-grid">
            {leagueMeta.quickLinks.map((item) => (
              <Link key={item.to} to={item.to} className="quick-link-card">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </Link>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          eyebrow="Scout Report"
          title="Built for a low-maintenance season refresh"
          description="Keep the front page focused on the league essentials and point everyone to the detail pages."
        >
          <div className="overview-list">
            <div>
              <span className="overview-list__label">League format</span>
              <strong>Keeper league with annual retention limits</strong>
            </div>
            <div>
              <span className="overview-list__label">Active owners</span>
              <strong>{teams.length} returning teams</strong>
            </div>
            <div>
              <span className="overview-list__label">Primary goal</span>
              <strong>Fast rules lookup and keeper tracking</strong>
            </div>
          </div>
        </SectionCard>
      </section>
    </div>
  );
}

export default HomePage;
