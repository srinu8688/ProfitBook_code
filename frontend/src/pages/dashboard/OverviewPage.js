import React from 'react';
import { useAuth } from '../../context/AuthContext';

const RECOMMENDATIONS = [
  { ticker: 'RELIANCE', sector: 'Energy', cmp: '2,847', target: '3,200', sl: '2,650', action: 'BUY', type: 'strong-buy', upside: '+12.4%' },
  { ticker: 'INFY', sector: 'IT', cmp: '1,456', target: '1,620', sl: '1,380', action: 'BUY', type: 'buy', upside: '+11.3%' },
  { ticker: 'HDFCBANK', sector: 'Banking', cmp: '1,682', target: '1,580', sl: '1,720', action: 'SELL', type: 'sell', upside: '-6.1%' },
  { ticker: 'TCS', sector: 'IT', cmp: '3,921', target: '4,150', sl: '3,780', action: 'BUY', type: 'buy', upside: '+5.8%' },
  { ticker: 'TATAMOTORS', sector: 'Auto', cmp: '876', target: '870', sl: '860', action: 'HOLD', type: 'hold', upside: '-0.7%' },
  { ticker: 'BAJFINANCE', sector: 'NBFC', cmp: '7,124', target: '7,800', sl: '6,900', action: 'BUY', type: 'buy', upside: '+9.5%' },
];

const ALERTS = [
  { ticker: 'ADANIENT', action: 'Buy above 2,480 — target 2,720', time: '10:24 AM', target: '+9.7%', dir: 'up', type: 'buy' },
  { ticker: 'WIPRO', action: 'Exit partial @ 520 — book profits', time: '11:02 AM', target: '+6.2%', dir: 'up', type: 'buy' },
  { ticker: 'ONGC', action: 'SL hit @ 268 — exit immediately', time: '11:45 AM', target: '-3.1%', dir: 'down', type: 'sell' },
  { ticker: 'LTIM', action: 'Fresh buy opportunity at 5,240', time: '12:30 PM', target: '+8.4%', dir: 'up', type: 'buy' },
  { ticker: 'SUNPHARMA', action: 'Hold — revised target to 1,320', time: '1:15 PM', target: '+4.5%', dir: 'up', type: 'hold' },
];

const SECTORS = [
  { name: 'IT', pct: 2.14, dir: 'up', width: 85 },
  { name: 'Banking', pct: 0.68, dir: 'up', width: 55 },
  { name: 'Pharma', pct: 1.32, dir: 'up', width: 68 },
  { name: 'FMCG', pct: -0.45, dir: 'down', width: 35 },
  { name: 'Auto', pct: -1.12, dir: 'down', width: 52 },
  { name: 'Energy', pct: 0.91, dir: 'up', width: 60 },
  { name: 'Metals', pct: -0.73, dir: 'down', width: 42 },
  { name: 'Realty', pct: 1.87, dir: 'up', width: 78 },
];

const MiniSparkline = ({ up }) => {
  const pts = up
    ? '0,22 8,18 16,20 24,14 32,16 40,10 48,12 56,6 64,8'
    : '0,8 8,12 16,10 24,16 32,14 40,20 48,18 56,24 64,22';
  return (
    <svg className="fr-mover-bar" viewBox="0 0 64 28">
      <polyline className={up ? 'spark-up' : 'spark-down'} points={pts} />
    </svg>
  );
};

const MOVERS = [
  { sym: 'IRFC', name: 'IRFC', price: '198.40', chg: '+4.82%', up: true },
  { sym: 'NHPC', name: 'NHPC', price: '84.25', chg: '+3.91%', up: true },
  { sym: 'CESC', name: 'CESC', price: '142.70', chg: '+3.14%', up: true },
  { sym: 'RECLTD', name: 'REC Ltd', price: '488.55', chg: '-2.87%', up: false },
  { sym: 'IDEA', name: 'Vodafone I', price: '12.40', chg: '-2.43%', up: false },
];

const OverviewPage = () => {
  const { user } = useAuth();

  return (
    <div className="fr-page">
      {/* Welcome */}
      <div style={{
        background: 'linear-gradient(120deg, #0b1c3d 0%, #1a3a6e 60%, #0d3060 100%)',
        borderRadius: 16, padding: '28px 32px', marginBottom: 24,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', right: 32, top: -10, fontSize: 120, opacity: 0.04, fontFamily: 'DM Serif Display, serif', color: 'white' }}>₹</div>
        <div>
          <div style={{ color: '#c9a84c', fontSize: 13, fontWeight: 700, letterSpacing: 1, marginBottom: 6 }}>WELCOME BACK</div>
          <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: 28, color: 'white', marginBottom: 6 }}>
            Good day, {user?.fullName?.split(' ')[0]}! 👋
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14 }}>
            Markets are open · 6 new research calls today · Your portfolio is up <span style={{ color: '#00c896', fontWeight: 700 }}>+2.4%</span>
          </p>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          {[
            { label: 'Active Calls', val: '24' },
            { label: 'Accuracy', val: '84%' },
            { label: 'Avg Return', val: '+18.2%' },
          ].map(s => (
            <div key={s.label} style={{
              background: 'rgba(255,255,255,0.06)', borderRadius: 10,
              padding: '14px 20px', textAlign: 'center',
              border: '1px solid rgba(255,255,255,0.1)',
            }}>
              <div style={{ fontFamily: 'DM Serif Display, serif', fontSize: 22, color: '#c9a84c' }}>{s.val}</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Stat cards */}
      <div className="fr-stats-grid">
        {[
          { label: 'Research Calls', val: '248', change: '+12 this week', dir: 'up', color: 'gold', icon: '📋' },
          { label: 'Success Rate', val: '84%', change: '+2.1% vs last month', dir: 'up', color: 'green', icon: '✅' },
          { label: 'Avg Upside', val: '18.2%', change: 'Per recommendation', dir: 'up', color: 'blue', icon: '📈' },
          { label: 'Stocks Covered', val: '500+', change: 'Across all sectors', dir: 'up', color: 'red', icon: '🏦' },
        ].map(s => (
          <div className={`fr-stat-card ${s.color}`} key={s.label}>
            <div className="fr-stat-icon">{s.icon}</div>
            <div className="fr-stat-label">{s.label}</div>
            <div className="fr-stat-value">{s.val}</div>
            <div className={`fr-stat-change ${s.dir}`}>
              {s.dir === 'up' ? '▲' : '▼'} {s.change}
            </div>
          </div>
        ))}
      </div>

      {/* Main grid: Recommendations + Alerts */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16, marginBottom: 24 }}>
        {/* Recommendations table */}
        <div className="fr-card">
          <div className="fr-card-header">
            <div>
              <div className="fr-card-title">Latest Recommendations</div>
              <div className="fr-card-subtitle">Updated today · SEBI compliant research</div>
            </div>
            <button className="fr-view-all">View All →</button>
          </div>
          <table className="fr-table">
            <thead>
              <tr>
                <th>Stock</th>
                <th>CMP (₹)</th>
                <th>Target (₹)</th>
                <th>S/L (₹)</th>
                <th>Upside</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {RECOMMENDATIONS.map(r => (
                <tr key={r.ticker}>
                  <td>
                    <div className="stock-name">{r.ticker}</div>
                    <div className="stock-sector">{r.sector}</div>
                  </td>
                  <td style={{ fontWeight: 600 }}>₹{r.cmp}</td>
                  <td style={{ fontWeight: 600 }}>₹{r.target}</td>
                  <td style={{ color: '#ef4444', fontWeight: 600 }}>₹{r.sl}</td>
                  <td style={{ fontWeight: 700, color: r.action === 'SELL' ? '#ff4d6a' : '#00c896' }}>{r.upside}</td>
                  <td><span className={`fr-tag ${r.type}`}>{r.action}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Today's Alerts */}
        <div className="fr-card">
          <div className="fr-card-header">
            <div>
              <div className="fr-card-title">Today's Alerts</div>
              <div className="fr-card-subtitle">Real-time calls</div>
            </div>
          </div>
          {ALERTS.map(a => (
            <div className="fr-alert-row" key={a.ticker}>
              <div className={`fr-alert-dot ${a.type}`} />
              <div>
                <div className="fr-alert-ticker">{a.ticker}</div>
                <div className="fr-alert-action">{a.action}</div>
                <div className="fr-alert-time">{a.time}</div>
              </div>
              <div className={`fr-alert-target ${a.dir}`} style={{ marginLeft: 'auto' }}>{a.target}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Market Movers + Sectors */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {/* Top Movers */}
        <div className="fr-card">
          <div className="fr-card-header">
            <div className="fr-card-title">Top Movers</div>
            <button className="fr-view-all">NSE · BSE</button>
          </div>
          {MOVERS.map(m => (
            <div className="fr-mover-row" key={m.sym}>
              <div className="fr-mover-icon">{m.sym.slice(0, 3)}</div>
              <div>
                <div className="fr-mover-name">{m.sym}</div>
                <div className="fr-mover-exchange">{m.name}</div>
              </div>
              <MiniSparkline up={m.up} />
              <div className="fr-mover-price">
                <div className="fr-mover-val">₹{m.price}</div>
                <div className={`fr-mover-chg ${m.up ? 'up' : 'down'}`}>{m.chg}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Sector Heatmap */}
        <div className="fr-card">
          <div className="fr-card-header">
            <div className="fr-card-title">Sector Performance</div>
            <div className="fr-card-subtitle">Today's movement</div>
          </div>
          <div className="fr-sector-list">
            {SECTORS.map(s => (
              <div className="fr-sector-row" key={s.name}>
                <div className="fr-sector-name">{s.name}</div>
                <div className="fr-sector-bar-wrap">
                  <div className={`fr-sector-bar ${s.dir}`} style={{ width: `${s.width}%` }} />
                </div>
                <div className={`fr-sector-pct ${s.dir}`}>
                  {s.dir === 'up' ? '+' : ''}{s.pct}%
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverviewPage;
