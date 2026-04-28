import React, { useState, useEffect } from 'react';

const TICKERS = [
  { name: 'NIFTY 50', base: 22450.25, change: 0.68 },
  { name: 'SENSEX', base: 73850.0, change: 0.52 },
  { name: 'BANK NIFTY', base: 48320.75, change: -0.31 },
  { name: 'NIFTY IT', base: 32110.5, change: 1.14 },
];

const PAGE_TITLES = {
  overview: 'Dashboard Overview',
  research: 'Research Calls',
  market: 'Market Movers',
  services: 'Our Services',
  pricing: 'Pricing Plans',
  about: 'About Facto Research',
  contact: 'Contact Us',
};

const Topbar = ({ activePage }) => {
  const [tickers, setTickers] = useState(TICKERS.map(t => ({ ...t, value: t.base })));
  const [search, setSearch] = useState('');

  // Simulate live price updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTickers(prev =>
        prev.map(t => ({
          ...t,
          value: t.base + (Math.random() - 0.48) * t.base * 0.002,
          change: parseFloat((t.change + (Math.random() - 0.5) * 0.05).toFixed(2)),
        }))
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="fr-topbar">
      <div className="fr-topbar-title">{PAGE_TITLES[activePage] || 'Dashboard'}</div>

      {/* Live Ticker Bar */}
      <div className="fr-ticker-bar">
        {tickers.map(t => (
          <div className="fr-ticker-item" key={t.name}>
            <span className="fr-ticker-name">{t.name}</span>
            <span className="fr-ticker-val">{t.value.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
            <span className={`fr-ticker-chg ${t.change >= 0 ? 'up' : 'down'}`}>
              {t.change >= 0 ? '▲' : '▼'} {Math.abs(t.change).toFixed(2)}%
            </span>
          </div>
        ))}
      </div>

      <div className="fr-topbar-actions">
        <div className="fr-topbar-search">
          <span style={{ color: '#94a3b8', fontSize: 14 }}>🔍</span>
          <input
            placeholder="Search stocks..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="fr-icon-btn">
          🔔
          <span className="fr-notif-dot" />
        </div>

        <div className="fr-sebi-badge">SEBI Reg.</div>
      </div>
    </header>
  );
};

export default Topbar;
