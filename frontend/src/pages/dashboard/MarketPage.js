import React, { useState, useEffect } from 'react';

const BASE_STOCKS = [
  { sym: 'IRFC', name: 'Indian Railway Fin', price: 198.40, chg: 4.82, sector: 'Finance', vol: '4.2 Cr', mcap: '2.6L Cr' },
  { sym: 'NHPC', name: 'NHPC Ltd', price: 84.25, chg: 3.91, sector: 'Power', vol: '2.8 Cr', mcap: '84K Cr' },
  { sym: 'CESC', name: 'CESC Ltd', price: 142.70, chg: 3.14, sector: 'Utilities', vol: '1.1 Cr', mcap: '19K Cr' },
  { sym: 'ADANIENT', name: 'Adani Enterprises', price: 2480.50, chg: 2.71, sector: 'Conglomerate', vol: '0.8 Cr', mcap: '2.8L Cr' },
  { sym: 'LTIM', name: 'LTIMindtree', price: 5240.00, chg: 2.43, sector: 'IT', vol: '0.3 Cr', mcap: '1.5L Cr' },
  { sym: 'RECLTD', name: 'REC Ltd', price: 488.55, chg: -2.87, sector: 'Finance', vol: '3.1 Cr', mcap: '1.3L Cr' },
  { sym: 'IDEA', name: 'Vodafone Idea', price: 12.40, chg: -2.43, sector: 'Telecom', vol: '28 Cr', mcap: '68K Cr' },
  { sym: 'ONGC', name: 'ONGC', price: 265.30, chg: -1.98, sector: 'Energy', vol: '5.4 Cr', mcap: '3.3L Cr' },
  { sym: 'WIPRO', name: 'Wipro Ltd', price: 518.20, chg: -1.56, sector: 'IT', vol: '1.6 Cr', mcap: '2.7L Cr' },
  { sym: 'HDFCBANK', name: 'HDFC Bank', price: 1682.00, chg: -0.94, sector: 'Banking', vol: '1.8 Cr', mcap: '12.7L Cr' },
];

const MarketPage = () => {
  const [stocks, setStocks] = useState(BASE_STOCKS);
  const [tab, setTab] = useState('gainers');

  useEffect(() => {
    const interval = setInterval(() => {
      setStocks(prev => prev.map(s => ({
        ...s,
        price: parseFloat((s.price * (1 + (Math.random() - 0.5) * 0.002)).toFixed(2)),
        chg: parseFloat((s.chg + (Math.random() - 0.5) * 0.1).toFixed(2)),
      })));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const sorted = [...stocks].sort((a, b) =>
    tab === 'gainers' ? b.chg - a.chg : a.chg - b.chg
  );

  return (
    <div className="fr-page">
      <div className="fr-page-header">
        <h1>Market Movers</h1>
        <p>Top gainers and losers — live prices updated every few seconds</p>
      </div>

      {/* Index summary row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
        {[
          { name: 'NIFTY 50', val: '22,450', chg: '+0.68%', up: true },
          { name: 'SENSEX', val: '73,850', chg: '+0.52%', up: true },
          { name: 'BANK NIFTY', val: '48,320', chg: '-0.31%', up: false },
          { name: 'NIFTY IT', val: '32,110', chg: '+1.14%', up: true },
        ].map(idx => (
          <div key={idx.name} className="fr-card" style={{ textAlign: 'center', padding: 16 }}>
            <div style={{ fontSize: 11, color: 'var(--fr-muted)', fontWeight: 700, letterSpacing: 0.5, marginBottom: 6 }}>{idx.name}</div>
            <div style={{ fontFamily: 'DM Serif Display, serif', fontSize: 22, color: 'var(--fr-navy)', marginBottom: 4 }}>{idx.val}</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: idx.up ? 'var(--fr-green)' : 'var(--fr-red)' }}>
              {idx.up ? '▲' : '▼'} {idx.chg}
            </div>
          </div>
        ))}
      </div>

      {/* Tab toggle */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {['gainers', 'losers'].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            padding: '8px 22px', borderRadius: 8, cursor: 'pointer',
            fontFamily: 'DM Sans, sans-serif', fontSize: 13, fontWeight: 700,
            border: '1.5px solid',
            borderColor: tab === t ? (t === 'gainers' ? 'var(--fr-green)' : 'var(--fr-red)') : 'var(--fr-border)',
            background: tab === t ? (t === 'gainers' ? 'rgba(0,200,150,0.1)' : 'rgba(255,77,106,0.1)') : 'white',
            color: tab === t ? (t === 'gainers' ? 'var(--fr-green)' : 'var(--fr-red)') : 'var(--fr-muted)',
            textTransform: 'capitalize', transition: 'all 0.2s',
          }}>
            {t === 'gainers' ? '▲' : '▼'} Top {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
        <div style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--fr-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--fr-green)', display: 'inline-block', animation: 'pulse 1.5s infinite' }} />
          Live prices
        </div>
      </div>

      <div className="fr-card" style={{ padding: 0 }}>
        <table className="fr-table">
          <thead>
            <tr>
              <th style={{ paddingLeft: 22 }}>#</th>
              <th>Stock</th>
              <th>Sector</th>
              <th>Price (₹)</th>
              <th>Change %</th>
              <th>Volume</th>
              <th>Mkt Cap</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((s, i) => (
              <tr key={s.sym}>
                <td style={{ paddingLeft: 22, color: 'var(--fr-muted)', fontWeight: 700 }}>{i + 1}</td>
                <td>
                  <div className="stock-name">{s.sym}</div>
                  <div className="stock-sector">{s.name}</div>
                </td>
                <td><span style={{ fontSize: 11, background: 'var(--fr-bg)', padding: '3px 8px', borderRadius: 6, fontWeight: 600, color: 'var(--fr-muted)' }}>{s.sector}</span></td>
                <td style={{ fontWeight: 700, fontFamily: 'DM Serif Display, serif', fontSize: 15 }}>₹{s.price.toLocaleString('en-IN')}</td>
                <td>
                  <span style={{
                    fontWeight: 700, fontSize: 14,
                    color: s.chg >= 0 ? 'var(--fr-green)' : 'var(--fr-red)',
                  }}>
                    {s.chg >= 0 ? '▲' : '▼'} {Math.abs(s.chg).toFixed(2)}%
                  </span>
                </td>
                <td style={{ color: 'var(--fr-muted)', fontSize: 13 }}>{s.vol}</td>
                <td style={{ color: 'var(--fr-muted)', fontSize: 13 }}>{s.mcap}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MarketPage;
