import React from 'react';

const SERVICES = [
  {
    icon: '📊',
    name: 'Equity Recommendations',
    desc: 'Data-driven buy/sell/hold calls on NSE & BSE listed stocks, with clearly defined targets and stop losses for every recommendation.',
    tags: ['Intraday', 'Positional', 'Long-Term'],
  },
  {
    icon: '🔬',
    name: 'Fundamental Research',
    desc: 'In-depth company analysis covering financials, management quality, competitive moats, and valuation to identify multibagger opportunities.',
    tags: ['Annual Reports', 'Earnings Analysis', 'Sector Reports'],
  },
  {
    icon: '📉',
    name: 'Technical Analysis',
    desc: 'Chart-based study of price action, volume, and indicators to identify short-term trading opportunities with high reward-to-risk setups.',
    tags: ['Chart Patterns', 'Indicators', 'Support/Resistance'],
  },
  {
    icon: '🧺',
    name: 'Portfolio Baskets',
    desc: 'Curated baskets of 10–15 stocks designed for different risk profiles — conservative, moderate, and aggressive — with quarterly rebalancing.',
    tags: ['Conservative', 'Moderate', 'Aggressive'],
  },
  {
    icon: '🏭',
    name: 'Sectoral Insights',
    desc: 'Deep-dive reports on key sectors — Banking, IT, Pharma, FMCG, Auto — with macro outlook, key risks, and top stock picks within the sector.',
    tags: ['Macro View', 'Sector Rotation', 'Top Picks'],
  },
  {
    icon: '📰',
    name: 'Daily Market Reports',
    desc: 'Pre-market and post-market reports covering global cues, FII/DII activity, key events, and actionable ideas for the trading day.',
    tags: ['Pre-Market', 'Post-Market', 'FII/DII Data'],
  },
];

const ServicesPage = () => (
  <div className="fr-page">
    <div className="fr-page-header">
      <h1>Our Services</h1>
      <p>Comprehensive equity research solutions backed by 15 years of market expertise</p>
    </div>

    {/* Hero banner */}
    <div style={{
      background: 'linear-gradient(120deg, #0b1c3d, #1a3a6e)',
      borderRadius: 16, padding: '32px 36px', marginBottom: 28, color: 'white',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    }}>
      <div>
        <div style={{ color: 'var(--fr-gold)', fontSize: 12, fontWeight: 700, letterSpacing: 1.5, marginBottom: 8 }}>SEBI REGISTERED RESEARCH ANALYST</div>
        <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: 30, marginBottom: 10 }}>Truth Through Data</h2>
        <p style={{ opacity: 0.75, fontSize: 14, maxWidth: 480, lineHeight: 1.7 }}>
          Facto Research delivers unbiased, fact-based equity research to individual investors and institutions. Every recommendation is backed by rigorous analysis — no tips, no rumours.
        </p>
      </div>
      <div style={{ display: 'flex', gap: 20, flexShrink: 0 }}>
        {[['15+', 'Years Experience'], ['500+', 'Stocks Covered'], ['84%', 'Accuracy Rate']].map(([val, label]) => (
          <div key={label} style={{ textAlign: 'center', padding: '16px 20px', background: 'rgba(255,255,255,0.06)', borderRadius: 12, border: '1px solid rgba(255,255,255,0.1)' }}>
            <div style={{ fontFamily: 'DM Serif Display, serif', fontSize: 28, color: 'var(--fr-gold)' }}>{val}</div>
            <div style={{ fontSize: 11, opacity: 0.6, marginTop: 2 }}>{label}</div>
          </div>
        ))}
      </div>
    </div>

    {/* Services grid */}
    <div className="fr-services-grid">
      {SERVICES.map(s => (
        <div className="fr-service-card" key={s.name}>
          <div className="fr-service-emoji">{s.icon}</div>
          <div className="fr-service-name">{s.name}</div>
          <div className="fr-service-desc">{s.desc}</div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 14 }}>
            {s.tags.map(t => (
              <span key={t} style={{
                fontSize: 11, fontWeight: 600, padding: '3px 8px',
                background: 'rgba(11,28,61,0.06)', color: 'var(--fr-navy)',
                borderRadius: 6,
              }}>{t}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default ServicesPage;
