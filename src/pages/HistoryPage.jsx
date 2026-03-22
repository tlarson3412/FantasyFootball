import HistoryCard from '../components/HistoryCard';
import SectionCard from '../components/SectionCard';
import { history } from '../data/history';

function HistoryPage() {
  return (
    <div className="page-stack">
      <SectionCard
        eyebrow="League History"
        title="Champions and defining seasons"
        description="A quick season-by-season archive of how the league title has moved around the room."
      />
      <div className="history-list">
        {history.map((season) => (
          <HistoryCard key={season.season} {...season} />
        ))}
      </div>
    </div>
  );
}

export default HistoryPage;
