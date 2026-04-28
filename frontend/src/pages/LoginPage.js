import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, loading } = useAuth();

  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [alert, setAlert] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setFieldErrors(prev => ({ ...prev, [e.target.name]: '' }));
    setAlert(null);
  };

  const validate = () => {
    const errs = {};
    if (!form.email) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email';
    if (!form.password) errs.password = 'Password is required';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setFieldErrors(errs); return; }

    const result = await login(form.email, form.password);
    if (result.success) {
      navigate('/dashboard');
    } else {
      setAlert({ type: 'error', message: result.message });
    }
  };

  return (
    <div className="app-bg">
      <div style={{ width: '100%', maxWidth: 420 }}>
        <div className="auth-card">
          {/* Logo */}
          <div className="logo-wrap">
            <div className="logo-icon">FR</div>
            <span className="logo-text">Facto Reserch</span>
          </div>

          {/* Alert */}
          {alert && (
            <div className={`alert alert-${alert.type}`}>
              <span>{alert.type === 'error' ? '⚠️' : '✅'}</span>
              <span>{alert.message}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate>
            {/* Email */}
            <div className="input-group">
              <span className="input-icon">✉️</span>
              <input
                className={`input-field ${fieldErrors.email ? 'error' : ''}`}
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
              />
              {fieldErrors.email && <p className="field-error">⚠ {fieldErrors.email}</p>}
            </div>

            {/* Password */}
            <div className="input-group">
              <span className="input-icon">🔒</span>
              <input
                className={`input-field ${fieldErrors.password ? 'error' : ''}`}
                type={showPw ? 'text' : 'password'}
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                autoComplete="current-password"
              />
              <button
                type="button"
                className="eye-btn"
                onClick={() => setShowPw(v => !v)}
                tabIndex={-1}
              >
                {showPw ? '🙈' : '👁️'}
              </button>
              {fieldErrors.password && <p className="field-error">⚠ {fieldErrors.password}</p>}
            </div>

            {/* Sign In / Sign Up buttons */}
            <div className="btn-row" style={{ marginTop: 10 }}>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? <><span className="spinner" /> Signing in...</> : 'Sign In'}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate('/register')}
                disabled={loading}
              >
                Sign Up
              </button>
            </div>
          </form>

          {/* Forgot password */}
          <div className="forgot-wrap">
            <button className="btn-link" onClick={() => navigate('/forgot-password')}>
              Forgot Password?
            </button>
          </div>

          {/* Tagline */}
          <div className="tagline">
            Invest. <span>Grow.</span> Succeed!
          </div>

          {/* Terms */}
          <p className="terms">
            By continuing you agree to our{' '}
            <a href="#terms">Terms of Service</a> and{' '}
            <a href="#privacy">Privacy Policy</a>
          </p>
        </div>

        <p className="version-text">Version 1.0.0</p>
      </div>
    </div>
  );
};

export default LoginPage;
