import React from 'react';

const TEAM = [
  { name: 'Rajesh Sharma', role: 'Founder & Chief Analyst', exp: '15 years', sebi: 'INH000XXXXX', focus: 'Large Cap & Macro' },
  { name: 'Priya Mehta', role: 'Senior Research Analyst', exp: '9 years', sebi: 'INH000YYYYY', focus: 'Mid Cap & IT Sector' },
  { name: 'Arjun Kumar', role: 'Technical Analyst', exp: '7 years', sebi: 'INH000ZZZZZ', focus: 'F&O & Chart Patterns' },
  { name: 'Sneha Reddy', role: 'Fundamental Analyst', exp: '6 years', sebi: 'INH000AAAAA', focus: 'Pharma & FMCG' },
];

const AboutPage = () => (
  <div className="fr-page">
    {/* Hero */}
    <div className="fr-about-hero">
      <div style={{ color: 'var(--fr-gold)', fontSize: 12, fontWeight: 700, letterSpacing: 2, marginBottom: 10 }}>
        ABOUT FACTO RESEARCH
      </div>
      <h1>
        15 Years of <span className="fr-gold-text">Market Experience</span>
      </h1>
      <p style={{ marginTop: 14 }}>
        Facto Research was founded with one goal: to democratize high-quality equity research for Indian retail investors. We provide data-driven, unbiased analysis — free from tips, rumours, and market noise. Our SEBI-registered analysts bring decades of combined experience across all market segments.
      </p>
      <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
        <span style={{ background: 'var(--fr-gold)', color: 'var(--fr-navy)', fontSize: 12, fontWeight: 800, padding: '6px 14px', borderRadius: 20 }}>
          SEBI Registered
        </span>
        <span style={{ background: 'rgba(255,255,255,0.1)', color: 'white', fontSize: 12, fontWeight: 600, padding: '6px 14px', borderRadius: 20, border: '1px solid rgba(255,255,255,0.2)' }}>
          Est. 2009
        </span>
      </div>
    </div>

    {/* Stats */}
    <div className="fr-about-stats">
      {[
        { val: '15+', label: 'Years of Experience' },
        { val: '84%', label: 'Recommendation Accuracy' },
        { val: '12,000+', label: 'Satisfied Clients' },
        { val: '500+', label: 'Stocks Covered' },
      ].map(s => (
        <div className="fr-about-stat" key={s.label}>
          <div className="fr-about-stat-val">{s.val}</div>
          <div className="fr-about-stat-label">{s.label}</div>
        </div>
      ))}
    </div>

    {/* Philosophy */}
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
      <div className="fr-card">
        <div className="fr-card-title" style={{ marginBottom: 12 }}>Our Philosophy</div>
        <p style={{ fontSize: 14, color: 'var(--fr-muted)', lineHeight: 1.8, marginBottom: 12 }}>
          At Facto Research, we believe that the Indian retail investor deserves access to the same quality of research that institutional investors receive. Our "Truth Through Data" philosophy means every call we make is backed by hard numbers, not market sentiment or rumour.
        </p>
        <p style={{ fontSize: 14, color: 'var(--fr-muted)', lineHeight: 1.8 }}>
          We are long-term partners in your investment journey — not just a tip service. Our goal is to help you understand <em>why</em> we recommend a stock, not just what to buy.
        </p>
      </div>
      <div className="fr-card">
        <div className="fr-card-title" style={{ marginBottom: 12 }}>Our Process</div>
        {[
          { step: '01', title: 'Universe Screening', desc: 'We screen 500+ stocks across sectors using quantitative filters.' },
          { step: '02', title: 'Fundamental Analysis', desc: 'Deep financial modeling, management quality assessment & valuation.' },
          { step: '03', title: 'Technical Confirmation', desc: 'Entry and exit points defined using price action and key levels.' },
          { step: '04', title: 'Risk Management', desc: 'Every call has a defined stop-loss and position sizing guidance.' },
        ].map(p => (
          <div key={p.step} style={{ display: 'flex', gap: 12, marginBottom: 14 }}>
            <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--fr-navy)', color: 'var(--fr-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 800, flexShrink: 0 }}>{p.step}</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--fr-navy)', marginBottom: 2 }}>{p.title}</div>
              <div style={{ fontSize: 12, color: 'var(--fr-muted)' }}>{p.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Team */}
    <div className="fr-card">
      <div className="fr-card-header">
        <div className="fr-card-title">Our Analyst Team</div>
        <div className="fr-card-subtitle">SEBI registered research analysts</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        {TEAM.map(m => (
          <div key={m.name} style={{ background: 'var(--fr-bg)', borderRadius: 10, padding: 16, textAlign: 'center', border: '1px solid var(--fr-border)' }}>
            <div style={{
              width: 56, height: 56, borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--fr-navy), #1a3a6e)',
              color: 'var(--fr-gold)', fontFamily: 'DM Serif Display, serif',
              fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 12px',
            }}>
              {m.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--fr-navy)', marginBottom: 3 }}>{m.name}</div>
            <div style={{ fontSize: 12, color: 'var(--fr-muted)', marginBottom: 6 }}>{m.role}</div>
            <div style={{ fontSize: 11, color: 'var(--fr-green)', fontWeight: 600, marginBottom: 4 }}>{m.exp} experience</div>
            <div style={{ fontSize: 10, color: 'var(--fr-muted)', marginBottom: 4 }}>Focus: {m.focus}</div>
            <div style={{ fontSize: 10, background: 'rgba(0,200,150,0.1)', color: '#008060', padding: '2px 8px', borderRadius: 10, display: 'inline-block', fontWeight: 600 }}>
              {m.sebi}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default AboutPage;
