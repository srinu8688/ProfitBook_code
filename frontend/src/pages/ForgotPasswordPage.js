import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';

const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(null);
  const [emailError, setEmailError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) { setEmailError('Email is required'); return; }
    if (!/\S+@\S+\.\S+/.test(email)) { setEmailError('Enter a valid email'); return; }

    setLoading(true);
    try {
      const res = await authService.forgotPassword(email);
      setAlert({ type: 'success', message: res.data.message });
    } catch (err) {
      setAlert({ type: 'error', message: err.response?.data?.message || 'Something went wrong' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-bg">
      <div style={{ width: '100%', maxWidth: 420 }}>
        <div className="auth-card">
          <button className="back-btn" onClick={() => navigate('/')} style={{ position: 'relative', top: 0, left: 0, marginBottom: 12 }}>
            ← Back
          </button>

          <h2 className="page-title">Reset Password</h2>
          <p className="page-subtitle">Enter your email and we'll send you a reset link.</p>

          {alert && (
            <div className={`alert alert-${alert.type}`}>
              <span>{alert.type === 'error' ? '⚠️' : '✅'}</span>
              <span>{alert.message}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="input-group">
              <span className="input-icon">✉️</span>
              <input
                className={`input-field ${emailError ? 'error' : ''}`}
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setEmailError(''); setAlert(null); }}
                autoComplete="email"
              />
              {emailError && <p className="field-error">⚠ {emailError}</p>}
            </div>

            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
              {loading ? <><span className="spinner" />Sending...</> : 'Send Reset Link'}
            </button>
          </form>
        </div>
        <p className="version-text">Version 1.0.0</p>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
