import { Navigate, Route, Routes } from 'react-router-dom';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import HistoryPage from './pages/HistoryPage';
import HomePage from './pages/HomePage';
import KeepersPage from './pages/KeepersPage';
import RulesPage from './pages/RulesPage';
import TeamsPage from './pages/TeamsPage';
import { leagueMeta } from './data/league';

function App() {
  return (
    <div className="app-shell">
      <div className="background-glow background-glow-left" />
      <div className="background-glow background-glow-right" />
      <div className="background-mark background-mark--sun" />
      <div className="background-mark background-mark--chalk" />
      <Navbar leagueName={leagueMeta.leagueName} currentSeason={leagueMeta.currentSeason} />
      <main className="page-shell">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/rules" element={<RulesPage />} />
          <Route path="/keepers" element={<KeepersPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/teams" element={<TeamsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer leagueName={leagueMeta.leagueName} currentSeason={leagueMeta.currentSeason} />
    </div>
  );
}

export default App;
