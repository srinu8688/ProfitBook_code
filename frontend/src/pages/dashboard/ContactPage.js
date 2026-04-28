import React, { useState } from 'react';

const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="fr-page">
      <div className="fr-page-header">
        <h1>Contact Us</h1>
        <p>Have a question? Our team typically responds within 24 hours on business days.</p>
      </div>

      <div className="fr-contact-grid">
        {/* Form */}
        <div className="fr-card">
          <div className="fr-card-title" style={{ marginBottom: 18 }}>Send us a Message</div>

          {sent ? (
            <div style={{ textAlign: 'center', padding: '40px 20px' }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
              <div style={{ fontFamily: 'DM Serif Display, serif', fontSize: 22, color: 'var(--fr-navy)', marginBottom: 8 }}>Message Sent!</div>
              <div style={{ color: 'var(--fr-muted)', fontSize: 14, marginBottom: 20 }}>Thank you for reaching out. Our team will get back to you within 24 hours.</div>
              <button onClick={() => { setSent(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }); }}
                style={{ background: 'var(--fr-navy)', color: 'white', border: 'none', padding: '10px 24px', borderRadius: 8, cursor: 'pointer', fontFamily: 'DM Sans, sans-serif', fontWeight: 600 }}>
                Send Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div className="fr-input-wrap">
                  <label className="fr-label">Full Name *</label>
                  <input className="fr-input" name="name" value={form.name} onChange={handleChange} placeholder="Your full name" required />
                </div>
                <div className="fr-input-wrap">
                  <label className="fr-label">Email *</label>
                  <input className="fr-input" name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" required />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div className="fr-input-wrap">
                  <label className="fr-label">Phone</label>
                  <input className="fr-input" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" />
                </div>
                <div className="fr-input-wrap">
                  <label className="fr-label">Subject *</label>
                  <select className="fr-input" name="subject" value={form.subject} onChange={handleChange} required style={{ cursor: 'pointer' }}>
                    <option value="">Select subject...</option>
                    <option>Subscription Enquiry</option>
                    <option>Research Call Query</option>
                    <option>Technical Support</option>
                    <option>Billing & Payment</option>
                    <option>General Enquiry</option>
                  </select>
                </div>
              </div>
              <div className="fr-input-wrap">
                <label className="fr-label">Message *</label>
                <textarea className="fr-input textarea" name="message" value={form.message} onChange={handleChange} placeholder="Describe your query in detail..." required />
              </div>
              <button type="submit" className="fr-submit-btn">Send Message →</button>
            </form>
          )}
        </div>

        {/* Contact info */}
        <div className="fr-contact-info">
          <div style={{ marginBottom: 8 }}>
            <div style={{ fontFamily: 'DM Serif Display, serif', fontSize: 20, color: 'var(--fr-navy)', marginBottom: 6 }}>Get in Touch</div>
            <div style={{ fontSize: 13, color: 'var(--fr-muted)' }}>We're available Monday–Friday, 9 AM to 6 PM IST</div>
          </div>

          {[
            { icon: '📞', label: 'Phone', val: '+91 98765 43210' },
            { icon: '✉️', label: 'Email', val: 'research@factoresearch.com' },
            { icon: '📍', label: 'Office', val: '4th Floor, Trade Centre, Hyderabad, Telangana – 500034' },
            { icon: '🕘', label: 'Support Hours', val: 'Mon–Fri: 9 AM – 6 PM IST\nSat: 10 AM – 2 PM IST' },
          ].map(c => (
            <div className="fr-contact-item" key={c.label}>
              <div className="fr-contact-icon">{c.icon}</div>
              <div>
                <div className="fr-contact-label">{c.label}</div>
                <div className="fr-contact-val" style={{ whiteSpace: 'pre-line' }}>{c.val}</div>
              </div>
            </div>
          ))}

          {/* SEBI info */}
          <div style={{ background: 'rgba(11,28,61,0.04)', borderRadius: 10, padding: 16, border: '1px solid var(--fr-border)' }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--fr-navy)', marginBottom: 6 }}>⚖️ SEBI Registration</div>
            <div style={{ fontSize: 12, color: 'var(--fr-muted)', lineHeight: 1.7 }}>
              Facto Research is a SEBI Registered Research Analyst.<br />
              Reg. No: <strong>INH000XXXXX</strong><br />
              BASL Membership No: <strong>BASL1XXX</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
