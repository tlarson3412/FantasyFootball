import { NavLink } from 'react-router-dom';

const navigation = [
  { label: 'Home', to: '/' },
  { label: 'Rules', to: '/rules' },
  { label: 'Keepers', to: '/keepers' },
  { label: 'History', to: '/history' },
  { label: 'Teams', to: '/teams' },
];

function Navbar({ leagueName, currentSeason }) {
  return (
    <header className="topbar">
      <div className="topbar__inner">
        <div className="topbar__brand">
          <p className="eyebrow">Fantasy Football</p>
          <NavLink to="/" className="brand-mark">
            {leagueName}
          </NavLink>
          <p className="brand-subtitle">Season {currentSeason}</p>
        </div>
        <div className="nav-clubhouse">
          <p className="nav-clubhouse__label">Clubhouse Menu</p>
          <nav className="nav-links" aria-label="Main navigation">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  isActive ? 'nav-link nav-link--active' : 'nav-link'
                }
                end={item.to === '/'}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
