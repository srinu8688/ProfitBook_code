import React, { useState } from 'react';

const ALL_CALLS = [
  { ticker: 'RELIANCE', sector: 'Energy', cmp: '2,847', target: '3,200', sl: '2,650', action: 'BUY', type: 'strong-buy', upside: '+12.4%', analyst: 'Rahul S.', date: 'Apr 11, 2026', horizon: '3-6 months' },
  { ticker: 'INFY', sector: 'IT', cmp: '1,456', target: '1,620', sl: '1,380', action: 'BUY', type: 'buy', upside: '+11.3%', analyst: 'Priya M.', date: 'Apr 11, 2026', horizon: '1-3 months' },
  { ticker: 'HDFCBANK', sector: 'Banking', cmp: '1,682', target: '1,580', sl: '1,720', action: 'SELL', type: 'sell', upside: '-6.1%', analyst: 'Arjun K.', date: 'Apr 10, 2026', horizon: 'Short Term' },
  { ticker: 'TCS', sector: 'IT', cmp: '3,921', target: '4,150', sl: '3,780', action: 'BUY', type: 'buy', upside: '+5.8%', analyst: 'Rahul S.', date: 'Apr 10, 2026', horizon: '1-3 months' },
  { ticker: 'TATAMOTORS', sector: 'Auto', cmp: '876', target: '870', sl: '860', action: 'HOLD', type: 'hold', upside: '-0.7%', analyst: 'Sneha R.', date: 'Apr 09, 2026', horizon: 'Review' },
  { ticker: 'BAJFINANCE', sector: 'NBFC', cmp: '7,124', target: '7,800', sl: '6,900', action: 'BUY', type: 'buy', upside: '+9.5%', analyst: 'Priya M.', date: 'Apr 09, 2026', horizon: '6-12 months' },
  { ticker: 'SUNPHARMA', sector: 'Pharma', cmp: '1,245', target: '1,380', sl: '1,180', action: 'BUY', type: 'buy', upside: '+10.8%', analyst: 'Arjun K.', date: 'Apr 08, 2026', horizon: '3-6 months' },
  { ticker: 'ONGC', sector: 'Energy', cmp: '265', target: '310', sl: '248', action: 'BUY', type: 'buy', upside: '+16.9%', analyst: 'Rahul S.', date: 'Apr 08, 2026', horizon: '6-12 months' },
  { ticker: 'WIPRO', sector: 'IT', cmp: '518', target: '490', sl: '535', action: 'SELL', type: 'sell', upside: '-5.4%', analyst: 'Sneha R.', date: 'Apr 07, 2026', horizon: 'Short Term' },
  { ticker: 'LTIM', sector: 'IT', cmp: '5,240', target: '5,720', sl: '5,020', action: 'BUY', type: 'buy', upside: '+9.2%', analyst: 'Priya M.', date: 'Apr 07, 2026', horizon: '3-6 months' },
];

const FILTERS = ['All', 'BUY', 'SELL', 'HOLD'];
const SECTORS = ['All Sectors', 'IT', 'Banking', 'Energy', 'Auto', 'NBFC', 'Pharma'];

const ResearchPage = () => {
  const [filter, setFilter] = useState('All');
  const [sector, setSector] = useState('All Sectors');

  const filtered = ALL_CALLS.filter(c =>
    (filter === 'All' || c.action === filter) &&
    (sector === 'All Sectors' || c.sector === sector)
  );

  return (
    <div className="fr-page">
      <div className="fr-page-header">
        <h1>Research Calls</h1>
        <p>SEBI-compliant equity recommendations from our certified analysts</p>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {FILTERS.map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: '7px 18px', borderRadius: 8, cursor: 'pointer',
              fontFamily: 'DM Sans, sans-serif', fontSize: 13, fontWeight: 600,
              border: '1.5px solid',
              borderColor: filter === f ? 'var(--fr-navy)' : 'var(--fr-border)',
              background: filter === f ? 'var(--fr-navy)' : 'white',
              color: filter === f ? 'white' : 'var(--fr-muted)',
              transition: 'all 0.2s',
            }}>{f}</button>
          ))}
        </div>
        <select
          value={sector}
          onChange={e => setSector(e.target.value)}
          style={{
            padding: '8px 14px', borderRadius: 8, cursor: 'pointer',
            fontFamily: 'DM Sans, sans-serif', fontSize: 13,
            border: '1.5px solid var(--fr-border)',
            background: 'white', color: 'var(--fr-text)', outline: 'none',
          }}
        >
          {SECTORS.map(s => <option key={s}>{s}</option>)}
        </select>
        <div style={{ marginLeft: 'auto', fontSize: 13, color: 'var(--fr-muted)' }}>
          Showing <strong style={{ color: 'var(--fr-navy)' }}>{filtered.length}</strong> calls
        </div>
      </div>

      <div className="fr-card" style={{ padding: 0 }}>
        <table className="fr-table">
          <thead>
            <tr>
              <th style={{ paddingLeft: 22 }}>Stock</th>
              <th>CMP (₹)</th>
              <th>Target (₹)</th>
              <th>Stop Loss (₹)</th>
              <th>Upside</th>
              <th>Horizon</th>
              <th>Analyst</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(r => (
              <tr key={r.ticker + r.date}>
                <td style={{ paddingLeft: 22 }}>
                  <div className="stock-name">{r.ticker}</div>
                  <div className="stock-sector">{r.sector}</div>
                </td>
                <td style={{ fontWeight: 600 }}>₹{r.cmp}</td>
                <td style={{ fontWeight: 600, color: r.action === 'SELL' ? '#ff4d6a' : '#0b1c3d' }}>₹{r.target}</td>
                <td style={{ color: '#ef4444', fontWeight: 600 }}>₹{r.sl}</td>
                <td style={{ fontWeight: 700, color: r.upside.startsWith('+') ? 'var(--fr-green)' : 'var(--fr-red)' }}>{r.upside}</td>
                <td style={{ fontSize: 12, color: 'var(--fr-muted)' }}>{r.horizon}</td>
                <td style={{ fontSize: 12, fontWeight: 600 }}>{r.analyst}</td>
                <td style={{ fontSize: 12, color: 'var(--fr-muted)' }}>{r.date}</td>
                <td style={{ paddingRight: 16 }}><span className={`fr-tag ${r.type}`}>{r.action}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div style={{ padding: 40, textAlign: 'center', color: 'var(--fr-muted)' }}>
            No calls match the selected filters.
          </div>
        )}
      </div>

      <p style={{ marginTop: 14, fontSize: 11, color: 'var(--fr-muted)', lineHeight: 1.6 }}>
        ⚠️ <strong>Disclaimer:</strong> All research calls are for educational and informational purposes only. Investment in securities market is subject to market risks. Please read all related documents carefully before investing. SEBI Registration No: INH000XXXXX.
      </p>
    </div>
  );
};

export default ResearchPage;
