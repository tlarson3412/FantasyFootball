function Footer({ leagueName, currentSeason }) {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__panel">
          <p className="eyebrow">League Dugout</p>
          <p className="site-footer__title">{leagueName}</p>
          <p className="site-footer__copy">
            Static league reference for rules, keeper tracking, and season history.
          </p>
        </div>
        <p className="site-footer__meta">Updated for the {currentSeason} season.</p>
      </div>
    </footer>
  );
}

export default Footer;
