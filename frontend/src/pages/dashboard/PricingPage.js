import React, { useState } from 'react';

const PLANS = {
  cash: [
    {
      name: 'Starter',
      price: '₹4,999',
      period: '/ 3 months',
      features: ['5 Cash Stock Calls/month', 'Entry, Target & SL levels', 'WhatsApp alerts', 'Email support', 'Basic research reports'],
      btn: 'outline',
    },
    {
      name: 'Professional',
      price: '₹12,999',
      period: '/ 6 months',
      featured: true,
      badge: 'MOST POPULAR',
      features: ['15 Cash Stock Calls/month', 'Entry, Target & SL levels', 'WhatsApp + SMS alerts', 'Priority support', 'Full research reports', 'Sectoral insights', 'Portfolio tracking'],
      btn: 'solid',
    },
    {
      name: 'Elite',
      price: '₹22,999',
      period: '/ 12 months',
      features: ['Unlimited Cash Calls', 'Real-time alerts', 'Dedicated analyst', '24/7 support', 'Full research suite', 'IPO analysis', 'Monthly webinars', 'Portfolio basket'],
      btn: 'outline',
    },
  ],
  futures: [
    {
      name: 'Futures Basic',
      price: '₹7,999',
      period: '/ 3 months',
      features: ['3 Futures Calls/month', 'Defined risk management', 'WhatsApp alerts', 'Email support'],
      btn: 'outline',
    },
    {
      name: 'Futures Pro',
      price: '₹18,999',
      period: '/ 6 months',
      featured: true,
      badge: 'BEST VALUE',
      features: ['10 Futures Calls/month', 'Hedging strategies', 'WhatsApp + SMS', 'Priority support', 'Index futures coverage', 'Weekly outlook'],
      btn: 'solid',
    },
    {
      name: 'Futures Elite',
      price: '₹32,999',
      period: '/ 12 months',
      features: ['Unlimited Futures Calls', 'Index + Stock futures', 'Dedicated analyst', 'Real-time alerts', 'Rollover guidance', 'Monthly webinars'],
      btn: 'outline',
    },
  ],
  options: [
    {
      name: 'Options Starter',
      price: '₹5,999',
      period: '/ 3 months',
      features: ['3 Options Strategies/month', 'Weekly expiry calls', 'WhatsApp alerts', 'Email support'],
      btn: 'outline',
    },
    {
      name: 'Options Pro',
      price: '₹14,999',
      period: '/ 6 months',
      featured: true,
      badge: 'TOP CHOICE',
      features: ['10 Options Strategies/month', 'Monthly + Weekly expiry', 'Greeks explained', 'Priority support', 'WhatsApp + SMS', 'Volatility analysis'],
      btn: 'solid',
    },
    {
      name: 'Options Elite',
      price: '₹26,999',
      period: '/ 12 months',
      features: ['Unlimited Options calls', 'All expiry types', 'Dedicated analyst', 'Real-time alerts', 'Portfolio hedging', 'Monthly webinars'],
      btn: 'outline',
    },
  ],
};

const TABS = [
  { key: 'cash', label: '📊 Cash Stocks' },
  { key: 'futures', label: '📈 Futures' },
  { key: 'options', label: '⚡ Options' },
];

const PricingPage = () => {
  const [tab, setTab] = useState('cash');
  const plans = PLANS[tab];

  return (
    <div className="fr-page">
      <div className="fr-page-header">
        <h1>Transparent Pricing</h1>
        <p>No hidden fees. Choose a plan that fits your trading style and budget.</p>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 28, background: 'white', padding: 6, borderRadius: 10, border: '1px solid var(--fr-border)', width: 'fit-content' }}>
        {TABS.map(t => (
          <button key={t.key} onClick={() => setTab(t.key)} style={{
            padding: '9px 22px', borderRadius: 7, cursor: 'pointer',
            fontFamily: 'DM Sans, sans-serif', fontSize: 14, fontWeight: 600,
            border: 'none',
            background: tab === t.key ? 'var(--fr-navy)' : 'transparent',
            color: tab === t.key ? 'white' : 'var(--fr-muted)',
            transition: 'all 0.2s',
          }}>{t.label}</button>
        ))}
      </div>

      <div className="fr-pricing-grid">
        {plans.map(plan => (
          <div className={`fr-pricing-card ${plan.featured ? 'featured' : ''}`} key={plan.name}>
            {plan.badge && <div className="fr-pricing-badge">{plan.badge}</div>}
            <div className="fr-plan-name">{plan.name}</div>
            <div className="fr-plan-price">{plan.price}</div>
            <div className="fr-plan-period">{plan.period}</div>
            <ul className="fr-plan-features">
              {plan.features.map(f => (
                <li key={f}><span className="fr-check">✓</span> {f}</li>
              ))}
            </ul>
            <button className={`fr-plan-btn ${plan.btn}`}>Get Started</button>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 24, padding: 18, background: 'rgba(11,28,61,0.03)', borderRadius: 10, border: '1px solid var(--fr-border)' }}>
        <p style={{ fontSize: 12, color: 'var(--fr-muted)', lineHeight: 1.7 }}>
          ⚠️ <strong>Important Disclaimer:</strong> Investments in securities market are subject to market risks. Please read all related documents carefully before investing. Past performance of recommendations is not indicative of future results. Facto Research is a SEBI Registered Research Analyst. Registration No: INH000XXXXX. All plans include access to our investor education resources.
        </p>
      </div>
    </div>
  );
};

export default PricingPage;
